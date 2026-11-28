import { useQuery } from "@tanstack/react-query";
import { getApplications } from "../api/applicationApi";
import { useAdminStore } from "../store/useAdminStore";

export const useApplications = () => {
  const adminKey = useAdminStore((s) => s.adminKey);

  return useQuery({
    queryKey: ["applications", adminKey],
    queryFn: getApplications,
    enabled: !!adminKey, // key ke bina API call nahi
    retry: false,
  });
};