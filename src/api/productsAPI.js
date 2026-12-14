import { axiosInstance } from "./api";

export async function getProducts(){
    const res = await axiosInstance.get("/products/")
    if(res){
        return res.data
    }else{
        console.log("Error while fetch data")
    }
}
export async function getProductById(ID){
    const res = await axiosInstance.get(`/products/${ID}`)
     if(res){
        return res.data
    }else{
        console.log("Error while fetch data")
    }
}