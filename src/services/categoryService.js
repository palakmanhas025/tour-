import axios from "axios";
import { ADMIN_BASE_URL, CATEGORY_ADD ,CATEGORY_ALL ,CATEGORY_SINGLE ,CATEGORY_UPDATE ,CATEGORY_DELETE} from "../endpoints";

export const addCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_ADD, data)
    return response.data;
}

export const allCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_ALL, data)
    return response.data;
}

export const singleCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_SINGLE,data);
   return response.data;
};

// export const singleCategory = async (id) => {
//     const response = await axios.post(ADMIN_BASE_URL + CATEGORY_SINGLE, { _id: id })
//     return response.data;
// }

export const updateCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_UPDATE, data)
    return response.data;
}

export const deleteCategory = async (data) => {
    const response = await axios.post(ADMIN_BASE_URL + CATEGORY_DELETE, data)
    return response.data;
}

