import type { AxiosInstance } from "axios";

export default abstract class AuthAware {
    axiosInstance: AxiosInstance;

    constructor(axiosInstance: AxiosInstance) {
        this.axiosInstance = axiosInstance;
    }
}