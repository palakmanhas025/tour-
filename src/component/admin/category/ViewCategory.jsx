import { useEffect, useState } from "react";
import { singleCategory } from "../../../services/categoryService";

export default function ViewCategory({ show, onClose, categoryId }) {

    const [category, setCategory] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (show && categoryId) {
            fetchCategory();
        }
    }, [show, categoryId]);

    const fetchCategory = async () => {
        try {
            setLoading(true);

            const res = await singleCategory({ _id: categoryId });

            if (res.success === true || res.status === "200") {
                setCategory(res.data || res.category || res.result || null);
            } else {
                setCategory(null);
                console.log(res.message);
            }

        } catch (error) {
            console.log("Error fetching category:", error);
            setCategory(null);
        } finally {
            setLoading(false);
        }
    };

    if (!show) return null;

    return (
        <div
            className="modal fade show"
            style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <h2 className="modal-title h5">
                            Category Details
                        </h2>

                        <button
                            type="button"
                            className="btn-close"
                            onClick={onClose}
                            aria-label="Close"
                        />
                    </div>

                    <div className="modal-body">

                        {loading ? (
                            <div className="text-center p-3">
                                <div className="spinner-border text-primary" />
                                <p className="mt-2">Loading category...</p>
                            </div>
                        ) : category ? (

                            <dl className="row mb-0">

                                <dt className="col-sm-4">Category Name</dt>
                                <dd className="col-sm-8">
                                    {category.name || "N/A"}
                                </dd>

                                <dt className="col-sm-4">Description</dt>
                                <dd className="col-sm-8">
                                    {category.description || "N/A"}
                                </dd>

                                <dt className="col-sm-4">Image</dt>
                                <dd className="col-sm-8">
                                    {category.image ? (
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            style={{
                                                width: "120px",
                                                height: "100px",
                                                objectFit: "cover",
                                                borderRadius: "8px"
                                            }}
                                        />
                                    ) : "No image available"}
                                </dd>

                                <dt className="col-sm-4">Status</dt>
                                <dd className="col-sm-8">
                                    <span className={`badge ${category.status ? "bg-success" : "bg-danger"}`}>
                                        {category.status ? "Active" : "Inactive"}
                                    </span>
                                </dd>

                                <dt className="col-sm-4">Created At</dt>
                                <dd className="col-sm-8">
                                    {category.createdAt
                                        ? new Date(category.createdAt).toLocaleDateString()
                                        : category.createsAt
                                            ? new Date(category.createsAt).toLocaleDateString()
                                            : "N/A"}
                                </dd>

                            </dl>

                        ) : (
                            <p className="text-center text-danger">
                                Category details not found.
                            </p>
                        )}

                    </div>

                    <div className="modal-footer">
                        <button
                            className="btn btn-outline-secondary"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
