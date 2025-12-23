import usePlatformToast from "./usePlatformToast";

export default function useErrorHandler() {
  const toast = usePlatformToast();
  return (error: any) => {
    const errorMessage =
      error.response?.data?.message || error.message || "Something went wrong";
    toast(errorMessage, "error");
  };
}
