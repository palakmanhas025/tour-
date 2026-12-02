import axios from 'axios'
import {BASE_URL,LOGIN, ADMIN_BASE_URL} from "../endpoints"
export const login = async (data) => {
    const response = await axios.post( ADMIN_BASE_URL+LOGIN,data)
    return response.data
}