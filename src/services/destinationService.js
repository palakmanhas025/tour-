import axios from "axios";
import {ADMIN_BASE_URL , DESTINATION_ADD , DESTINATION_ALL , DESTINATION_SINGLE , DESTINATION_UPDATE , DESTINATION_DELETE} from "../endpoints"

export const addDestination = async (data) => {
   const response = await axios.post(ADMIN_BASE_URL + DESTINATION_ADD, (data))
   return response.data;
}

export const allDestination = async (data) => {
   const response = await axios.post(ADMIN_BASE_URL + DESTINATION_ALL, (data))
   
   return response.data;
}

export const singleDestination = async (data) => {
   const response = await axios.post(ADMIN_BASE_URL + DESTINATION_SINGLE, (data))
   
   return response.data;
}

export const updateDestination = async (data) => {
   const response = await axios.post(ADMIN_BASE_URL + DESTINATION_UPDATE, (data))
   
   return response.data;
}

export const deleteDestination = async (data) => {
   const response = await axios.post(ADMIN_BASE_URL + DESTINATION_DELETE, (data))
   
   return response.data;
}