import axios from'axios'

const api=axios.create({
    baseURL:
    import.meta.env.VITE_ENV=='production' ? import.meta.env.VITE_Backend_Url :"http://localhost:8080",
    withCredentials:true
})
export default api;


