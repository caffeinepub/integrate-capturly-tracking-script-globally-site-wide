import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CustomerInfo {
    fullName: string;
    sareePreferences: string;
    email: string;
    address: string;
    phoneNumber: string;
}
export interface backendInterface {
    deleteCustomerInfo(): Promise<void>;
    getAllCustomers(): Promise<Array<CustomerInfo>>;
    getCustomerCount(): Promise<bigint>;
    getSubmittedCustomerInfo(): Promise<CustomerInfo>;
    hasSubmittedInfo(): Promise<boolean>;
    submitCustomerInfo(fullName: string, address: string, phoneNumber: string, email: string, sareePreferences: string): Promise<void>;
    updateSubmittedCustomerInfo(fullName: string, address: string, phoneNumber: string, email: string, sareePreferences: string): Promise<void>;
}
