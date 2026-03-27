import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null); // For modal

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/api/products`);
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      } else {
        setError(data.message || "Failed to fetch products");
      }
    } catch (err) {
      setError("Failed to connect to server");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      const res = await fetch(`${API_URL}/api/products/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (data.success) {
        alert("✅ Product and images deleted successfully");
        fetchProducts(); // Refresh the list
      } else {
        alert("Failed to delete product");
      }
    } catch (err) {
      alert("Error while deleting product");
    }
  };

  const openDetails = (product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-2xl">Loading Products...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-10">
        <p className="text-red-500 text-xl">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-bold">All Products</h1>
            <p className="text-slate-400 mt-1">
              Total: {products.length} products
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={fetchProducts}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition flex items-center gap-2"
            >
              🔄 Refresh
            </button>

            <Link
              to="/admin/products"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-xl transition flex items-center gap-2 font-medium"
            >
              + Add New Product
            </Link>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-full">
              <thead>
                <tr className="bg-slate-800 text-left">
                  <th className="px-6 py-5 text-sm font-medium text-slate-300">
                    Image
                  </th>
                  <th className="px-6 py-5 text-sm font-medium text-slate-300">
                    Product Name
                  </th>
                  <th className="px-6 py-5 text-sm font-medium text-slate-300">
                    Type
                  </th>
                  <th className="px-6 py-5 text-sm font-medium text-slate-300">
                    Origin
                  </th>
                  <th className="px-6 py-5 text-sm font-medium text-slate-300">
                    Details
                  </th>
                  <th className="px-6 py-5 text-sm font-medium text-slate-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-slate-800/60 transition"
                  >
                    <td className="px-6 py-5">
                      {product.images && product.images.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {product.images.map((img, index) => (
                            <div key={index} className="relative group">
                              <img
                                src={img.url}
                                alt={`${product.productName} - ${index + 1}`}
                                className="w-14 h-14 object-cover rounded-xl border border-slate-700 hover:border-cyan-500 transition-all"
                              />
                              {index === 0 && product.images.length > 1 && (
                                <div className="absolute -top-1 -right-1 bg-cyan-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                  {product.images.length}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-xs text-slate-500">
                          No Image
                        </div>
                      )}
                    </td>

                    <td className="px-6 py-5">
                      <div className="font-semibold">{product.productName}</div>
                      {product.productName2 && (
                        <div className="text-sm text-slate-400 mt-1">
                          {product.productName2}
                        </div>
                      )}
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex flex-wrap gap-2">
                        {product.organic && (
                          <span className="px-3 py-1 text-xs bg-green-600 rounded-full">
                            Organic
                          </span>
                        )}
                        {product.conventional && (
                          <span className="px-3 py-1 text-xs bg-blue-600 rounded-full">
                            Conventional
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-5 text-sm">
                      {product.specs?.origin || "—"}
                    </td>

                    <td className="px-6 py-5">
                      <button
                        onClick={() => openDetails(product)}
                        className="px-5 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-xl text-sm transition"
                      >
                        View Full Details
                      </button>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex gap-3">
                        <Link
                          to={`/admin/products/edit/${product._id}`}
                          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-sm transition"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="px-5 py-2 bg-red-600 hover:bg-red-700 rounded-xl text-sm transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ==================== FULL DETAILS MODAL ==================== */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8 border-b border-slate-700 flex justify-between items-center sticky top-0 bg-slate-900">
              <h2 className="text-3xl font-bold">
                {selectedProduct.productName}
              </h2>
              <button
                onClick={closeModal}
                className="text-3xl text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="p-8 space-y-10">
              {/* Basic Info */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                  Basic Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <strong>Product Name:</strong> {selectedProduct.productName}
                  </div>
                  <div>
                    <strong>Product Name 2:</strong>{" "}
                    {selectedProduct.productName2 || "—"}
                  </div>
                  <div>
                    <strong>Organic:</strong>{" "}
                    {selectedProduct.organic ? "Yes" : "No"}
                  </div>
                  <div>
                    <strong>Conventional:</strong>{" "}
                    {selectedProduct.conventional ? "Yes" : "No"}
                  </div>
                  <div>
                    <strong>Created At:</strong>{" "}
                    {new Date(selectedProduct.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Images */}
              {selectedProduct.images?.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                    Images
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {selectedProduct.images.map((img, index) => (
                      <img
                        key={index}
                        src={img.url}
                        alt={`Product ${index}`}
                        className="w-40 h-40 object-cover rounded-2xl border border-slate-700"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              {selectedProduct.description && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                    Description
                  </h3>
                  <div
                    className="bg-slate-800 p-6 rounded-2xl text-slate-200 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: selectedProduct.description,
                    }}
                  />
                </div>
              )}

              {/* Specifications */}
              {selectedProduct.specs &&
                Object.keys(selectedProduct.specs).some(
                  (key) => selectedProduct.specs[key],
                ) && (
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                      Specifications
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4 bg-slate-800 p-6 rounded-2xl">
                      {Object.entries(selectedProduct.specs).map(
                        ([key, value]) =>
                          value && (
                            <div key={key} className="flex justify-between">
                              <span className="capitalize text-slate-400">
                                {key}:
                              </span>
                              <span className="font-medium">{value}</span>
                            </div>
                          ),
                      )}
                    </div>
                  </div>
                )}

              {/* Container */}
              {selectedProduct.container && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                    Container Capacity
                  </h3>
                  <div className="bg-slate-800 p-6 rounded-2xl grid md:grid-cols-2 gap-6">
                    <div>
                      <strong>20 Feet:</strong>{" "}
                      {selectedProduct.container.twenty}
                    </div>
                    <div>
                      <strong>40 Feet:</strong>{" "}
                      {selectedProduct.container.forty}
                    </div>
                  </div>
                </div>
              )}

              {/* Uses & Benefits */}
              <div className="grid md:grid-cols-2 gap-8">
                {selectedProduct.uses?.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                      Uses
                    </h3>
                    <ul className="list-disc pl-6 space-y-2 bg-slate-800 p-6 rounded-2xl">
                      {selectedProduct.uses.map((use, i) => (
                        <li key={i}>{use}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProduct.benefits?.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                      Health Benefits
                    </h3>
                    <ul className="list-disc pl-6 space-y-2 bg-slate-800 p-6 rounded-2xl">
                      {selectedProduct.benefits.map((benefit, i) => (
                        <li key={i}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Languages */}
              {selectedProduct.languages?.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                    Product Names in Different Languages
                  </h3>
                  <div className="bg-slate-800 p-6 rounded-2xl">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-700">
                          <th className="text-left py-3">Language</th>
                          <th className="text-left py-3">Product Name</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedProduct.languages.map((lang, i) => (
                          <tr
                            key={i}
                            className="border-b border-slate-700 last:border-0"
                          >
                            <td className="py-3">{lang.language}</td>
                            <td className="py-3 font-medium">{lang.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
