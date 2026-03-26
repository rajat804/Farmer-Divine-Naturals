import React, { useState, useRef } from "react";

const ProductForm = () => {
  const editorRef = useRef(null);

  const [productName, setProductName] = useState("");
  const [productName2, setProductName2] = useState("");

  const [organic, setOrganic] = useState(false);
  const [conventional, setConventional] = useState(false);

  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [uses, setUses] = useState([""]);
  const [benefits, setBenefits] = useState([""]);

  const [languages, setLanguages] = useState([
    { language: "English", value: "Flax seed / Linseed" },
  ]);
  const API_URL = import.meta.env.VITE_API_URL;
  const [specs, setSpecs] = useState({
    origin: "",
    harvest: "",
    color: "",
    packaging: "",
    labeling: "",
    shelfLife: "",
    gmo: "",
    specification: "",
  });

  const [container, setContainer] = useState({
    twenty: "22 MT",
    forty: "26 MT",
  });

  const [description, setDescription] = useState("");

  /* ---------------- DESCRIPTION EDITOR ---------------- */
  const formatText = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  const handleEditorInput = () => {
    if (editorRef.current) {
      setDescription(editorRef.current.innerHTML);
    }
  };

  /* ---------------- IMAGE HANDLING ---------------- */
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);   // Replace all images (you can change to append if needed)
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  /* ---------------- USES ---------------- */
  const addUse = () => setUses([...uses, ""]);

  const removeUse = (index) => {
    setUses(uses.filter((_, i) => i !== index));
  };

  const handleUseChange = (index, value) => {
    const updated = [...uses];
    updated[index] = value;
    setUses(updated);
  };

  /* ---------------- BENEFITS ---------------- */
  const addBenefit = () => setBenefits([...benefits, ""]);

  const removeBenefit = (index) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const handleBenefitChange = (index, value) => {
    const updated = [...benefits];
    updated[index] = value;
    setBenefits(updated);
  };

  /* ---------------- LANGUAGE ---------------- */
  const addLanguage = () => {
    setLanguages([...languages, { language: "", value: "" }]);
  };

  const removeLanguage = (index) => {
    setLanguages(languages.filter((_, i) => i !== index));
  };

  const handleLanguageChange = (index, field, value) => {
    const updated = [...languages];
    updated[index][field] = value;
    setLanguages(updated);
  };

  /* ---------------- SPECIFICATIONS ---------------- */
  const handleSpecChange = (field, value) => {
    setSpecs((prev) => ({ ...prev, [field]: value }));
  };

  /* ---------------- CONTAINER ---------------- */
  const handleContainerChange = (field, value) => {
    setContainer((prev) => ({ ...prev, [field]: value }));
  };

  /* ---------------- SUBMIT TO BACKEND ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!productName.trim()) {
      alert("Product Name is required!");
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData();

    // Basic fields
    formData.append("productName", productName);
    formData.append("productName2", productName2);
    formData.append("organic", organic);
    formData.append("conventional", conventional);
    formData.append("description", description);

    // Arrays & Objects (Must stringify)
    formData.append("uses", JSON.stringify(uses.filter((u) => u.trim() !== "")));
    formData.append("benefits", JSON.stringify(benefits.filter((b) => b.trim() !== "")));
    formData.append("languages", JSON.stringify(languages));

    formData.append("specs", JSON.stringify(specs));
    formData.append("container", JSON.stringify(container));

    // Append Images
    images.forEach((image) => {
      formData.append("images", image);
    });

    try {
      const response = await fetch(`${API_URL}/api/products/create`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        alert("✅ Product created successfully!");

        // Reset form after success
        resetForm();
      } else {
        alert(`❌ Error: ${result.message}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Failed to connect to server. Make sure backend is running on port 5000.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setProductName("");
    setProductName2("");
    setOrganic(false);
    setConventional(false);
    setImages([]);
    setUses([""]);
    setBenefits([""]);
    setLanguages([{ language: "English", value: "Flax seed / Linseed" }]);
    setSpecs({
      origin: "",
      harvest: "",
      color: "",
      packaging: "",
      labeling: "",
      shelfLife: "",
      gmo: "",
      specification: "",
    });
    setContainer({
      twenty: "22 MT",
      forty: "26 MT",
    });
    setDescription("");
    if (editorRef.current) {
      editorRef.current.innerHTML = "";
    }
  };

  return (
    <div className="p-8 bg-slate-950 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-8">Create Product</h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* PRODUCT BASIC INFO */}
        <div className="bg-slate-900 p-6 rounded-xl space-y-4">
          <h2 className="text-xl font-semibold">Product Info</h2>

          <input
            placeholder="Product Name *"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full p-3 bg-slate-800 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />

          <input
            placeholder="Product Name 2 (Optional)"
            value={productName2}
            onChange={(e) => setProductName2(e.target.value)}
            className="w-full p-3 bg-slate-800 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

          {/* Image Upload */}
          <div>
            <label className="block mb-2">Multiple Images (Max 10)</label>
            <input 
              type="file" 
              multiple 
              accept="image/*"
              onChange={handleImageUpload} 
              className="block w-full text-sm text-gray-400"
            />

            <div className="flex gap-3 mt-4 flex-wrap">
              {images.map((img, index) => (
                <div key={index} className="relative">
                  <img
                    src={URL.createObjectURL(img)}
                    className="w-20 h-20 object-cover rounded border border-slate-700"
                    alt="preview"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={organic}
                onChange={() => setOrganic(!organic)}
              />
              Organic Product
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={conventional}
                onChange={() => setConventional(!conventional)}
              />
              Conventional Product
            </label>
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Description</h2>
          <div className="flex gap-2 mb-4 flex-wrap">
            <button type="button" onClick={() => formatText("bold")} className="px-4 py-2 bg-slate-700 rounded hover:bg-slate-600">Bold</button>
            <button type="button" onClick={() => formatText("italic")} className="px-4 py-2 bg-slate-700 rounded hover:bg-slate-600">Italic</button>
            <button type="button" onClick={() => formatText("underline")} className="px-4 py-2 bg-slate-700 rounded hover:bg-slate-600">Underline</button>
            <button type="button" onClick={() => formatText("insertUnorderedList")} className="px-4 py-2 bg-slate-700 rounded hover:bg-slate-600">• Bullet List</button>
            <button type="button" onClick={() => formatText("insertOrderedList")} className="px-4 py-2 bg-slate-700 rounded hover:bg-slate-600">1. Numbered List</button>
          </div>

          <div
            ref={editorRef}
            contentEditable
            onInput={handleEditorInput}
            className="bg-white text-black p-5 rounded min-h-[180px] focus:outline-none"
          />
        </div>

        {/* SPECIFICATIONS - Now Connected */}
        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Specifications</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              placeholder="Country of Origin"
              value={specs.origin}
              onChange={(e) => handleSpecChange("origin", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
            <input
              placeholder="Harvest Period"
              value={specs.harvest}
              onChange={(e) => handleSpecChange("harvest", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
            <input
              placeholder="Color"
              value={specs.color}
              onChange={(e) => handleSpecChange("color", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
            <input
              placeholder="Packaging"
              value={specs.packaging}
              onChange={(e) => handleSpecChange("packaging", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
            <input
              placeholder="Labeling"
              value={specs.labeling}
              onChange={(e) => handleSpecChange("labeling", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
            <input
              placeholder="Shelf Life"
              value={specs.shelfLife}
              onChange={(e) => handleSpecChange("shelfLife", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
            <input
              placeholder="GMO Status"
              value={specs.gmo}
              onChange={(e) => handleSpecChange("gmo", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
            <input
              placeholder="Specification"
              value={specs.specification}
              onChange={(e) => handleSpecChange("specification", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
          </div>
        </div>

        {/* CONTAINER - Now Connected */}
        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Container Capacity</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              placeholder="20 Feet Quantity"
              value={container.twenty}
              onChange={(e) => handleContainerChange("twenty", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
            <input
              placeholder="40 Feet Quantity"
              value={container.forty}
              onChange={(e) => handleContainerChange("forty", e.target.value)}
              className="p-3 bg-slate-800 rounded"
            />
          </div>
        </div>

        {/* USES, BENEFITS, LANGUAGE - Same as before */}
        {/* Uses */}
        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Uses</h2>
          {uses.map((use, index) => (
            <div key={index} className="flex gap-2 mb-3">
              <input
                value={use}
                onChange={(e) => handleUseChange(index, e.target.value)}
                className="w-full p-3 bg-slate-800 rounded"
              />
              <button
                type="button"
                onClick={() => removeUse(index)}
                className="bg-red-500 px-4 rounded hover:bg-red-600"
              >
                X
              </button>
            </div>
          ))}
          <button type="button" onClick={addUse} className="bg-cyan-500 px-5 py-2 rounded hover:bg-cyan-600">
            + Add Use
          </button>
        </div>

        {/* Benefits */}
        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Health Benefits</h2>
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-2 mb-3">
              <input
                value={benefit}
                onChange={(e) => handleBenefitChange(index, e.target.value)}
                className="w-full p-3 bg-slate-800 rounded"
              />
              <button
                type="button"
                onClick={() => removeBenefit(index)}
                className="bg-red-500 px-4 rounded hover:bg-red-600"
              >
                X
              </button>
            </div>
          ))}
          <button type="button" onClick={addBenefit} className="bg-cyan-500 px-5 py-2 rounded hover:bg-cyan-600">
            + Add Benefit
          </button>
        </div>

        {/* Language Names */}
        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Language Names</h2>
          {languages.map((item, index) => (
            <div key={index} className="flex gap-2 mb-3">
              <input
                placeholder="Language"
                value={item.language}
                onChange={(e) => handleLanguageChange(index, "language", e.target.value)}
                className="p-3 bg-slate-800 rounded w-1/3"
              />
              <input
                placeholder="Product Name"
                value={item.value}
                onChange={(e) => handleLanguageChange(index, "value", e.target.value)}
                className="p-3 bg-slate-800 rounded w-2/3"
              />
              <button
                type="button"
                onClick={() => removeLanguage(index)}
                className="bg-red-500 px-4 rounded hover:bg-red-600"
              >
                X
              </button>
            </div>
          ))}
          <button type="button" onClick={addLanguage} className="bg-cyan-500 px-5 py-2 rounded hover:bg-cyan-600">
            + Add Language
          </button>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="mt-10">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-600 px-10 py-4 rounded-xl font-semibold text-lg transition-all"
          >
            {isSubmitting ? "Creating Product..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;