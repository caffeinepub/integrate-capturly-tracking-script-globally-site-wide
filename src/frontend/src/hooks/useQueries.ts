import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CustomerInfo } from "../backend";
import { useActor } from "./useActor";

interface CustomerFormData {
  fullName: string;
  address: string;
  phoneNumber: string;
  email: string;
  sareePreferences: string;
}

export function useSubmitCustomerInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CustomerFormData) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.submitCustomerInfo(
        data.fullName,
        data.address,
        data.phoneNumber,
        data.email,
        data.sareePreferences,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["hasSubmittedInfo"] });
      queryClient.invalidateQueries({ queryKey: ["submittedCustomerInfo"] });
    },
  });
}

export function useHasSubmittedInfo() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ["hasSubmittedInfo"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.hasSubmittedInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetSubmittedCustomerInfo() {
  const { actor, isFetching } = useActor();
  const { data: hasSubmitted } = useHasSubmittedInfo();

  return useQuery<CustomerInfo | null>({
    queryKey: ["submittedCustomerInfo"],
    queryFn: async () => {
      if (!actor || !hasSubmitted) return null;
      try {
        return await actor.getSubmittedCustomerInfo();
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && hasSubmitted === true,
  });
}

export function useUpdateCustomerInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CustomerFormData) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.updateSubmittedCustomerInfo(
        data.fullName,
        data.address,
        data.phoneNumber,
        data.email,
        data.sareePreferences,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["submittedCustomerInfo"] });
    },
  });
}

export function useGetAllCustomers() {
  const { actor, isFetching } = useActor();

  return useQuery<CustomerInfo[]>({
    queryKey: ["allCustomers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCustomers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCustomerCount() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ["customerCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getCustomerCount();
    },
    enabled: !!actor && !isFetching,
  });
}
