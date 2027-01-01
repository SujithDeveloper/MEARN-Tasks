import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: "https://storedesk-server.onrender.com",
    timeout: 10000
})

// Global Error Handling
axiosInstance.interceptors.response.use(
    (response) => {
        console.log("API Response Received");
        return response
    },
    (error) => {
        if(error.response) {
            const status = error.response.status
            if(status == 401) {
                console.log("Unauthorized Access - Redirect to Login page");
            }else if(status == 404) {
                console.log("API not Found");
            }else if(status == 500) {
                console.log("Server Error"); 
            }else {
                console.log("Error: " + error.message);
            }
            return Promise.reject(error)
        }
    }
)

export default axiosInstance