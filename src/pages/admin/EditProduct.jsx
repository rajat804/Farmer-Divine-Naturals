import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const editorRef = useRef(null);

  const [formData, setFormData] = useState({
    productName: "",
    productName2: "",
    organic: false,
    conventional: false,
    description: "",
    uses: [""],
    benefits: [""],
    languages: [{ language: "English", value: "" }],
    specs: {
      origin: "", harvest: "", color: "", packaging: "", labeling: "",
      shelfLife: "", gmo: "", specification: ""
    },
    container: { twenty: "22 MT", forty: "26 MT" }
  });

  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deletingImageId, setDeletingImageId] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

  // Fetch Product Data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        console.log('Fetching product with ID:', id);
        const res = await fetch(`${API_URL}/api/products/${id}`);
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();

        if (data.success) {
          const p = data.product;
          console.log('Product loaded:', p.productName);
          console.log('Images:', p.images);

          setFormData({
            productName: p.productName || "",
            productName2: p.productName2 || "",
            organic: Boolean(p.organic),
            conventional: Boolean(p.conventional),
            description: p.description || "",
            uses: p.uses?.length > 0 ? p.uses : [""],
            benefits: p.benefits?.length > 0 ? p.benefits : [""],
            languages: p.languages?.length > 0 ? p.languages : [{ language: "English", value: "" }],
            specs: p.specs || {},
            container: p.container || { twenty: "22 MT", forty: "26 MT" }
          });

          setExistingImages(p.images || []);

          if (editorRef.current && p.description) {
            editorRef.current.innerHTML = p.description;
          }
        }
      } catch (err) {
        console.error("Fetch error:", err);
        alert("Failed to load product data: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id, API_URL]);

  // Delete Existing Image from Cloudinary and Database
  // In your EditProduct.jsx removeExistingImage function
const removeExistingImage = async (public_id) => {
  if (!window.confirm("Delete this image permanently?")) return;
  
  setDeletingImageId(public_id);
  
  try {
    // Encode the public_id to handle special characters
    const encodedPublicId = encodeURIComponent(public_id);
    const deleteUrl = `${API_URL}/api/products/${id}/image/${encodedPublicId}`;
    console.log("Deleting image from:", deleteUrl);
    
    const response = await fetch(deleteUrl, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      }
    });
      console.log("Response status:", response.status);
      console.log("Response ok:", response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Delete response error:", errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Delete result:", result);

      if (result.success) {
        setExistingImages(prev => prev.filter(img => img.public_id !== public_id));
        alert("✅ Image deleted successfully!");
      } else {
        alert(result.message || "Failed to delete image");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error while deleting image: " + err.message);
    } finally {
      setDeletingImageId(null);
    }
  };

  // Rest of your handlers remain the same...
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (name) => {
    setFormData(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSpecChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      specs: { ...prev.specs, [field]: value }
    }));
  };

  const handleContainerChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      container: { ...prev.container, [field]: value }
    }));
  };

  const handleArrayChange = (field, index, value) => {
    setFormData(prev => {
      const updated = [...prev[field]];
      updated[index] = value;
      return { ...prev, [field]: updated };
    });
  };

  const addItem = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], ""]
    }));
  };

  const removeItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleLanguageChange = (index, key, value) => {
    setFormData(prev => {
      const updated = [...prev.languages];
      updated[index] = { ...updated[index], [key]: value };
      return { ...prev, languages: updated };
    });
  };

  const formatText = (command) => {
    document.execCommand(command, false, null);
    if (editorRef.current) {
      setFormData(prev => ({ ...prev, description: editorRef.current.innerHTML }));
    }
  };

  const handleNewImageUpload = (e) => {
    setNewImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const submitData = new FormData();

    submitData.append("productName", formData.productName);
    submitData.append("productName2", formData.productName2);
    submitData.append("organic", formData.organic);
    submitData.append("conventional", formData.conventional);
    submitData.append("description", editorRef.current?.innerHTML || formData.description);

    submitData.append("uses", JSON.stringify(formData.uses.filter(u => u.trim())));
    submitData.append("benefits", JSON.stringify(formData.benefits.filter(b => b.trim())));
    submitData.append("languages", JSON.stringify(formData.languages));
    submitData.append("specs", JSON.stringify(formData.specs));
    submitData.append("container", JSON.stringify(formData.container));

    newImages.forEach(img => submitData.append("images", img));

    try {
      const res = await fetch(`${API_URL}/api/products/${id}`, {
        method: "PUT",
        body: submitData,
      });

      const result = await res.json();

      if (result.success) {
        alert("✅ Product updated successfully!");
        navigate("/admin/show-products");
      } else {
        alert(result.message || "Update failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error updating product");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center text-2xl">
        Loading Product...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 lg:p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Edit Product</h1>
        <p className="text-slate-400 mb-10">Update all product details</p>

        <form onSubmit={handleSubmit} className="space-y-10">

          {/* Basic Information */}
          <div className="bg-slate-900 p-8 rounded-3xl">
            <h2 className="text-2xl font-semibold mb-6">Basic Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <input
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                placeholder="Product Name *"
                className="p-4 bg-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                required
              />
              <input
                name="productName2"
                value={formData.productName2}
                onChange={handleChange}
                placeholder="Product Name 2 (Optional)"
                className="p-4 bg-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div className="flex gap-8 mt-8">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={formData.organic} onChange={() => handleCheckbox("organic")} className="w-5 h-5 accent-cyan-500" />
                Organic Product
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={formData.conventional} onChange={() => handleCheckbox("conventional")} className="w-5 h-5 accent-cyan-500" />
                Conventional Product
              </label>
            </div>
          </div>

          {/* Images Section */}
          <div className="bg-slate-900 p-8 rounded-3xl">
            <h2 className="text-2xl font-semibold mb-6">Product Images</h2>

            {existingImages.length > 0 && (
              <div className="mb-8">
                <p className="text-sm text-slate-400 mb-3">Existing Images ({existingImages.length})</p>
                <div className="flex flex-wrap gap-4">
                  {existingImages.map((img) => (
                    <div key={img.public_id} className="relative group">
                      <img 
                        src={img.url} 
                        className="w-28 h-28 object-cover rounded-2xl border border-slate-700" 
                        alt="product"
                      />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(img.public_id)}
                        disabled={deletingImageId === img.public_id}
                        className={`absolute -top-2 -right-2 bg-red-600 hover:bg-red-700 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm transition ${
                          deletingImageId === img.public_id ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                      >
                        {deletingImageId === img.public_id ? '...' : '✕'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm mb-3">Add New Images</label>
              <input 
                type="file" 
                multiple 
                accept="image/*"
                onChange={handleNewImageUpload}
                className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-slate-700 file:text-white file:cursor-pointer"
              />
              {newImages.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {newImages.map((file, i) => (
                    <img key={i} src={URL.createObjectURL(file)} className="w-20 h-20 object-cover rounded-xl" alt="preview" />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="bg-slate-900 p-8 rounded-3xl">
            <h2 className="text-2xl font-semibold mb-6">Description</h2>
            <div className="flex gap-3 mb-4 flex-wrap">
              {["bold", "italic", "underline", "insertUnorderedList", "insertOrderedList"].map(cmd => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => formatText(cmd)}
                  className="px-5 py-2 bg-slate-700 rounded-xl hover:bg-slate-600 text-sm"
                >
                  {cmd === "bold" && "Bold"}
                  {cmd === "italic" && "Italic"}
                  {cmd === "underline" && "Underline"}
                  {cmd === "insertUnorderedList" && "Bullet List"}
                  {cmd === "insertOrderedList" && "Number List"}
                </button>
              ))}
            </div>
            <div
              ref={editorRef}
              contentEditable
              className="min-h-[200px] bg-white text-black p-6 rounded-2xl focus:outline-none border border-slate-300"
            />
          </div>

          {/* Specifications & Container */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900 p-8 rounded-3xl">
              <h2 className="text-2xl font-semibold mb-6">Specifications</h2>
              <div className="grid gap-5">
                <input value={formData.specs.origin} onChange={(e) => handleSpecChange("origin", e.target.value)} placeholder="Country of Origin" className="p-4 bg-slate-800 rounded-2xl w-full" />
                <input value={formData.specs.harvest} onChange={(e) => handleSpecChange("harvest", e.target.value)} placeholder="Harvest Period" className="p-4 bg-slate-800 rounded-2xl w-full" />
                <input value={formData.specs.color} onChange={(e) => handleSpecChange("color", e.target.value)} placeholder="Color" className="p-4 bg-slate-800 rounded-2xl w-full" />
                <input value={formData.specs.packaging} onChange={(e) => handleSpecChange("packaging", e.target.value)} placeholder="Packaging" className="p-4 bg-slate-800 rounded-2xl w-full" />
                <input value={formData.specs.labeling} onChange={(e) => handleSpecChange("labeling", e.target.value)} placeholder="Labeling" className="p-4 bg-slate-800 rounded-2xl w-full" />
                <input value={formData.specs.shelfLife} onChange={(e) => handleSpecChange("shelfLife", e.target.value)} placeholder="Shelf Life" className="p-4 bg-slate-800 rounded-2xl w-full" />
                <select value={formData.specs.gmo} onChange={(e) => handleSpecChange("gmo", e.target.value)} className="p-4 bg-slate-800 rounded-2xl w-full">
                  <option value="">Select GMO Status</option>
                  <option value="GMO Free">GMO Free</option>
                  <option value="Non-GMO">Non-GMO</option>
                  <option value="Certified Organic">Certified Organic</option>
                </select>
                <textarea value={formData.specs.specification} onChange={(e) => handleSpecChange("specification", e.target.value)} placeholder="Specification Details" rows="3" className="p-4 bg-slate-800 rounded-2xl w-full" />
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-3xl">
              <h2 className="text-2xl font-semibold mb-6">Container Capacity</h2>
              <div className="space-y-5">
                <label className="text-sm text-slate-400">20 Feet Container</label>
                <input
                  value={formData.container.twenty}
                  onChange={(e) => handleContainerChange("twenty", e.target.value)}
                  className="w-full p-4 bg-slate-800 rounded-2xl"
                  placeholder="20 Feet Container Quantity"
                />
                <label className="text-sm text-slate-400">40 Feet Container</label>
                <input
                  value={formData.container.forty}
                  onChange={(e) => handleContainerChange("forty", e.target.value)}
                  className="w-full p-4 bg-slate-800 rounded-2xl"
                  placeholder="40 Feet Container Quantity"
                />
              </div>
            </div>
          </div>

          {/* Uses */}
          <div className="bg-slate-900 p-8 rounded-3xl">
            <h2 className="text-2xl font-semibold mb-6">Uses</h2>
            {formData.uses.map((item, index) => (
              <div key={index} className="flex gap-3 mb-4">
                <input
                  value={item}
                  onChange={(e) => handleArrayChange("uses", index, e.target.value)}
                  className="flex-1 p-4 bg-slate-800 rounded-2xl"
                  placeholder="Enter use..."
                />
                <button
                  type="button"
                  onClick={() => removeItem("uses", index)}
                  className="bg-red-600 px-6 rounded-2xl hover:bg-red-700"
                >
                  ✕
                </button>
              </div>
            ))}
            <button type="button" onClick={() => addItem("uses")} className="bg-cyan-600 px-6 py-3 rounded-2xl hover:bg-cyan-700">
              + Add Use
            </button>
          </div>

          {/* Health Benefits */}
          <div className="bg-slate-900 p-8 rounded-3xl">
            <h2 className="text-2xl font-semibold mb-6">Health Benefits</h2>
            {formData.benefits.map((item, index) => (
              <div key={index} className="flex gap-3 mb-4">
                <input
                  value={item}
                  onChange={(e) => handleArrayChange("benefits", index, e.target.value)}
                  className="flex-1 p-4 bg-slate-800 rounded-2xl"
                  placeholder="Enter benefit..."
                />
                <button
                  type="button"
                  onClick={() => removeItem("benefits", index)}
                  className="bg-red-600 px-6 rounded-2xl hover:bg-red-700"
                >
                  ✕
                </button>
              </div>
            ))}
            <button type="button" onClick={() => addItem("benefits")} className="bg-cyan-600 px-6 py-3 rounded-2xl hover:bg-cyan-700">
              + Add Benefit
            </button>
          </div>

          {/* Language Names */}
          <div className="bg-slate-900 p-8 rounded-3xl">
            <h2 className="text-2xl font-semibold mb-6">Language Translations</h2>
            {formData.languages.map((item, index) => (
              <div key={index} className="flex gap-3 mb-4">
                <input
                  value={item.language}
                  onChange={(e) => handleLanguageChange(index, "language", e.target.value)}
                  className="w-1/3 p-4 bg-slate-800 rounded-2xl"
                  placeholder="Language"
                />
                <input
                  value={item.value}
                  onChange={(e) => handleLanguageChange(index, "value", e.target.value)}
                  className="flex-1 p-4 bg-slate-800 rounded-2xl"
                  placeholder="Product Name in this language"
                />
                <button
                  type="button"
                  onClick={() => removeItem("languages", index)}
                  className="bg-red-600 px-6 rounded-2xl hover:bg-red-700"
                >
                  ✕
                </button>
              </div>
            ))}
            <button type="button" onClick={() => addItem("languages")} className="bg-cyan-600 px-6 py-3 rounded-2xl hover:bg-cyan-700">
              + Add Language
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-8">
            <button
              type="button"
              onClick={() => navigate("/admin/show-products")}
              className="flex-1 py-5 bg-slate-700 hover:bg-slate-600 rounded-3xl font-semibold text-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-600 rounded-3xl font-semibold text-lg transition"
            >
              {isSubmitting ? "Updating Product..." : "Update Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;