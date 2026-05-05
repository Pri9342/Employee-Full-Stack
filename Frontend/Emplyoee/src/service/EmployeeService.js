import axios from "axios";

const linkConnect = axios.create({
    baseURL:"http://localhost:8081"
})
export default linkConnect