import { useEffect, useState } from "react";
import { singleDestination, updateDestination } from "../../../services/destinationService";
import toast from "react-hot-toast";

export default function EditDestination({show, onClose, onSuccess,destinationId}) {

    const [name, setName] = useState("");
    const [state, setState] = useState("");
    const [category, setCategory] = useState("");
    const [besttimetovisit, setBesttimetovisit] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("true");
    const [image, setImage] = useState(null);
    const [oldImage, setOldImage] = useState("");

    const [loading, setLoading] = useState(false);

    // Fetch single destination
    const fetchDestination = async () => {
        try {
            const res = await singleDestination({ _id: destinationId });

            if (res.success) {
                const data = res.data;

                setName(data.name || "");
                setState(data.state || "");
                setCategory(data.category || "");
                setBesttimetovisit(data.besttimetovisit || "");
                setDescription(data.description || "");
                setStatus(String(data.status));
                setOldImage(data.image || "");
                setImage(null);
            } else {
                toast.error(res.message || "Destination not found");
            }

        } catch (error) {
            console.log(error);
            toast.error("Failed to fetch destination");
        }
    };

   

    // Update destination
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !state || !category || !besttimetovisit || !status) {
            toast.error("Please fill all required fields");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("_id", destinationId);
            formData.append("name", name);
            formData.append("state", state);
            formData.append("category", category);
            formData.append("besttimetovisit", besttimetovisit);
            formData.append("description", description);
            formData.append("status", status);

            if (image) {
                formData.append("image", image);
            }

            const res = await updateDestination(formData);

            if (res.success) {
                toast.success(res.message || "Destination updated successfully");

                onSuccess();
                onClose();
            } else {
                toast.error(res.message || "Failed to update destination");
            }

        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

     useEffect(() => {
        if (show && destinationId) {
            fetchDestination();
        }
    }, [show, destinationId]);

     if (!show) return null;
    return (
        <div
            className={`modal fade ${show ? "show d-block" : ""}`}
            tabIndex={-1}
            aria-hidden={!show}
            style={{ backgroundColor: show ? "rgba(0,0,0,0.5)" : "transparent" }}
        >
            <div className="modal-dialog modal-lg">
                <div className="modal-content">

                    <form onSubmit={handleSubmit}>

                        <div className="modal-header">
                            <h2 className="modal-title h5">
                                Edit destination
                            </h2>

                            <button
                                type="button"
                                className="btn-close"
                                onClick={onClose}
                                aria-label="Close"
                            />
                        </div>

                        <div className="modal-body">

                            <div className="row g-3">

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Destination name *
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        State *
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={state}
                                        onChange={(e) => setState(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Category *
                                    </label>

                                    <select
                                        className="form-select"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        required
                                    >
                                        <option value="">Select</option>
                                        <option value="Adventure">Adventure</option>
                                        <option value="Honeymoon">Honeymoon</option>
                                        <option value="Family">Family</option>
                                        <option value="Religious">Religious</option>
                                        <option value="Wildlife">Wildlife</option>
                                        <option value="Beach">Beach</option>
                                        <option value="Hill Station">Hill Station</option>
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Best time to visit *
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={besttimetovisit}
                                        onChange={(e) => setBesttimetovisit(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="col-12">
                                    <label className="form-label">
                                        Short description
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows={3}
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Status *
                                    </label>

                                    <select
                                        className="form-select"
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                        required
                                    >
                                        <option value="">Select</option>
                                        <option value="true">Active</option>
                                        <option value="false">Inactive</option>
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">
                                        Image
                                    </label>

                                    <input
                                        type="file"
                                        className="form-control"
                                        accept="image/*"
                                        onChange={(e) => setImage(e.target.files[0])}
                                    />

                                    {oldImage && (
                                        <div className="mt-2">
                                            <small>Current image:</small>
                                            <br />
                                            <img
                                                src={oldImage}
                                                alt="Current destination"
                                                width="100"
                                                height="70"
                                                style={{ objectFit: "cover" }}
                                            />
                                        </div>
                                    )}
                                </div>

                            </div>

                        </div>

                        <div className="modal-footer">

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={onClose}
                            >
                                Cancel
                            </button>

                            <button
                                className="btn btn-primary"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Updating..." : "Update destination"}
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
}
