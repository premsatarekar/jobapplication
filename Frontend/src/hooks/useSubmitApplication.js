import { useMutation } from "@tanstack/react-query";
import { submitApplication } from "../api/applicationApi";

export const useSubmitApplication = () =>
  useMutation({
    mutationFn: submitApplication,
  });