import { useEffect, useState } from "react";
import { singleCategory, updateCategory } from "../../../services/categoryService";
import toast from "react-hot-toast";

export default function EditCategory({ show, onClose, onSuccess, categoryId }) {

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [oldImage, setOldImage] = useState("");
    const [loading, setLoading] = useState(false);

  

    const fetchCategory = async () => {
        try {
            // setLoading(true);

            const res = await singleCategory({ _id: categoryId });

            if (res.success === true || res.status === "200") {

                const data = res.data;

                setName(data.name || "");
                setDescription(data.description || "");
                setOldImage(data.image || "");
                setImage(null);

            } else {
                toast.error(res.message || "Category not found");
            }

        } catch (error) {
            console.error(error);
            toast.error("Unable to load category");
         } 
        // finally {
        //     setLoading(false);
        // }
    };

    // Update category
    const handleCategoryUpdate = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Please enter category name");
            return;
        }

        if (!description.trim()) {
            toast.error("Please enter description");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("_id", categoryId);
            formData.append("name", name);
            formData.append("description", description);

            // Send image only if a new image is selected
            if (image) {
                formData.append("image", image);
            }

            const res = await updateCategory(formData);

            if (res.success === true || res.status === "200") {
                toast.success(res.message || "Category updated successfully");

                onClose();

                if (onSuccess) {
                    onSuccess();
                }

            } else {
                toast.error(res.message || "Category update failed");
            }

        } catch (error) {
            console.error("Update category error:", error);
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

      // Fetch existing category details
    useEffect(() => {
        if (show && categoryId) {
            fetchCategory();
        }
    }, [show, categoryId]);

    if (!show) return null;

    return (
        <>
            <div
                className="modal fade show d-block"
                tabIndex={-1}
                role="dialog"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">

                        {/* Modal Header */}
                        <div className="modal-header">
                            <h1 className="modal-title fs-5">
                                Edit Category
                            </h1>

                            <button
                                type="button"
                                className="btn-close"
                                onClick={onClose}
                            />
                        </div>

                        {/* Modal Form */}
                        <form
                            className="needs-validation"
                            onSubmit={handleCategoryUpdate}
                        >

                            <div className="modal-body">

                                {loading && !name ? (
                                    <div className="text-center p-3">
                                        <div className="spinner-border text-primary" />
                                        <p className="mt-2">Loading category...</p>
                                    </div>
                                ) : (
                                    <div className="row g-3">

                                        {/* Category Name */}
                                        <div className="col-md-6">
                                            <label
                                                className="form-label"
                                                htmlFor="m-cname"
                                            >
                                                Category name <span className="text-danger">*</span>
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                id="m-cname"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                required
                                            />

                                        </div>

                                        {/* Description */}
                                        <div className="col-md-6">
                                            <label
                                                className="form-label"
                                                htmlFor="m-cdesc"
                                            >
                                                Description <span className="text-danger">*</span>
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                id="m-cdesc"
                                                value={description}
                                                onChange={(e) => setDescription(e.target.value)}
                                                required
                                            />

                                        </div>

                                        {/* Image */}
                                        <div className="col-md-12">
                                            <label
                                                className="form-label"
                                                htmlFor="m-cimage"
                                            >
                                                Category Image
                                            </label>

                                            <input
                                                type="file"
                                                className="form-control"
                                                id="m-cimage"
                                                accept="image/*"
                                                onChange={(e) => setImage(e.target.files[0] || null)}
                                            />

                                            {oldImage && (
                                                <div className="mt-3">
                                                    <p className="form-label">
                                                        Current Image:
                                                    </p>

                                                    <img
                                                        src={oldImage}
                                                        alt="Category"
                                                        style={{
                                                            width: "120px",
                                                            height: "100px",
                                                            objectFit: "cover",
                                                            borderRadius: "5px"
                                                        }}
                                                    />
                                                </div>
                                            )}

                                            {image && (
                                                <p className="text-success mt-2">
                                                    New image: {image.name}
                                                </p>
                                            )}
                                        </div>

                                    </div>
                                )}

                            </div>

                            {/* Modal Footer */}
                            <div className="modal-footer">

                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="btn btn-outline-secondary"
                                    disabled={loading}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="btn btn-primary"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? "Updating..." : "Update Category"}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            </div>

            <div className="modal-backdrop fade show"></div>
        </>
    );
}
