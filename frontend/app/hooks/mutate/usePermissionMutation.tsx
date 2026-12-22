import { useMutation } from "@tanstack/react-query";

const permissionMutation = async (e: FormData) => {};

export default function usePermissionMutation() {
    return useMutation({
        mutationFn: permissionMutation,
        onSuccess: () => {
            console.log("mutation success");
        },
        onError: (e) => {
            console.error("mutation failed");
        },
    });
}
