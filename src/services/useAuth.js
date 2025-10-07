import { useMutation, useQuery } from '@tanstack/react-query';
import { ChangePassword, check_email, check_phone, getBalanceHistory, getProfile, getProfileParent, getQrcode, getWithdrawal, logout, postLogin, postLoginAgent, postLoginParent, postNotificationasread, postRegister, postRegisterParent, postRequestWithdrawal, postSendNotification, postToggleSuspend, postTransferFunds, postVerifyAgent, putEditProfile } from '../api/auth';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useTokenStore } from './tokenStore';

///Student 
export function useLogin() {
    const navigate = useNavigate();
    const setAccessToken = useTokenStore((state) => state.setAccessToken);

    const { mutate, data, error, isLoading } = useMutation({
        mutationFn: (data) => postLogin(data),
        onSuccess: (response) => {
            if (response.body.accessToken) {
                console.log(response.body.accessToken)
                setAccessToken(response.body.accessToken);
            }
            console.log(response.body)
            toast.success('Login successful');
            // navigate('/path');
            console.log(response)
            // localStorage.setItem('user', data?.username)
            // if (data?.email === "Parent") {
            //     navigate("/parent-dashboard");
            // } else if (data?.email === "Teacher") {
            //     navigate("/teacher-dashboard");
            // }  else if (data?.email === "Organization") {
            //     navigate("/organization-dashboard");
            // } else {
            //     navigate("/path");
            // } 
        },
        onError: () => {
            toast.error('Login failed: Invalid credentials');
        },
    });

    return { mutate, data, error, isLoading };
}

export const useLogout = () => {
    const navigate = useNavigate();
    const { mutate: log, data, error } = useMutation({
        mutationFn: (data) => logout(data),
        onSuccess: (response) => {
            localStorage.removeItem('Access_Token');
            localStorage.removeItem('Refresh_Token');
            navigate('/login');
        },
        onError: (error) => {
            return error

        }
    });
    return { log }
}

export function useRegister() {
    const navigate = useNavigate();
    const { mutate, data, error, isLoading } = useMutation({
        mutationFn: (data) => postRegister(data),
        onSuccess: (response) => {
            console.log(response)
            navigate('/login');
            toast.success('Successfully Registered');
        },
        onError: (error) => {
            console.log(error)
            toast.error(error?.response?.data?.detail);
        }
    });
    return { mutate, data, error, isLoading };
}

export const useProfile = () => {
    const { isLoading, data, error } = useQuery({
        queryKey: 'profile',
        queryFn: getProfile
    });
    return { isLoading, data, error };
}

///Parent

export function useRegisterParent() {
    const navigate = useNavigate();
    const { mutate, data, error, isLoading } = useMutation({
        mutationFn: (data) => postRegisterParent(data),
        onSuccess: (response) => {
            console.log(response)
            navigate('/loginParent');
            toast.success('Successfully Registered');
        },
        onError: (error) => {
            console.log(error)
            toast.error(error?.response?.data?.detail);
        }
    });
    return { mutate, data, error, isLoading };
}

export function useLoginParent() {
    const navigate = useNavigate();
    const setAccessToken = useTokenStore((s) => s.setAccessToken);

    const { mutate, data, error, isLoading } = useMutation({
        mutationFn: postLoginParent,
        onSuccess: (response) => {
            const accessToken = response?.body?.accessToken;
            console.log(response?.body)
            if (accessToken) {
                setAccessToken(accessToken);
            }
            toast.success("Login successful");
                navigate("/parent");
        },
        onError: () => {
            toast.error("Invalid credentials");
        },
    });

    return { mutate, data, error, isLoading };
}
export const useProfileParent = () => {
    const { isLoading, data, error } = useQuery({
        queryKey: 'profile',
        queryFn: getProfileParent
    });
    return { isLoading, data, error };
}
///



export const useChangePassword = () => {
    const { mutate, data, error } = useMutation({
        mutationFn: (data) => ChangePassword(data),
        onSuccess: (response) => {
            console.log(response)
            toast.success('Successful');
        },
        onError: (error) => {
            console.log(error)
            toast.error('Error Occurred');
            return error
        }
    });
    return { mutate, error }
}

export const useEditProfile = () => {
    const { mutate, data, error } = useMutation({
        mutationFn: (data) => putEditProfile(data),
        onSuccess: (response) => {
            console.log(response)
            toast.success('Successfully Registered');
        },
        onError: (error) => {
            console.log(error)
            toast.error('Error Occurred');
            return error

        }
    });
    return { mutate, error }
}


export const useBalanceHistory = () => {
    const { isLoading, data } = useQuery({
        queryKey: 'history',
        queryFn: getBalanceHistory
    });
    return { isLoading, data };
}

export const useRequestWithdrawal = () => {
    const { mutate, data, error } = useMutation({
        mutationFn: (data) => postRequestWithdrawal(data),
        onSuccess: (response) => {
            console.log(response)
            toast.success('Successful Requested');
        },
        onError: (error) => {
            console.log(error)
            toast.error('Error Occurred');
            return error

        }
    });
    return { mutate, error }
}


export const useWithdrawal = () => {
    const { isLoading, data } = useQuery({
        queryKey: 'withdrawal',
        queryFn: getWithdrawal
    });
    return { isLoading, data };
}


export const useTransferFunds = () => {
    const { mutate, data, error } = useMutation({
        mutationFn: (data) => postTransferFunds(data),
        onSuccess: (response) => {
            console.log(response)
            toast.success('Successful Transfer Funds');
        },
        onError: (error) => {
            console.log(error)
            toast.error('Error Occurred');
            return error

        }
    });
    return { mutate, error }
}

///



export const useCheckEmail = () => {
    const { mutate: checkEmail, data, error: errorEmail } = useMutation({
        mutationFn: (data) => check_email(data),
        onSuccess: (response) => {
        },
        onError: (error) => {
            return error

        }
    });
    return { checkEmail, errorEmail }
}

export const useCheckPhone = () => {
    const { mutate: checkPhone, data, error: errorPhone } = useMutation({
        mutationFn: (data) => check_phone(data),
        onSuccess: (response) => {
        },
        onError: (error) => {
            return error

        }
    });
    return { checkPhone, errorPhone }
}

export function useLoginAgent() {
    const navigate = useNavigate();
    const { mutate, data, error } = useMutation({
        mutationFn: (data) => postLoginAgent(data),
        onSuccess: (response) => {
            localStorage.setItem('accessToken', response.access_token);
            localStorage.setItem('refreshToken', response.refresh_token);

            toast.success('Successfully Login');
            navigate('/home');
        },
        onError: (error) => {
            toast.error('Login not Successful, Invalid credentials');
        }
    });
    return { mutate, data, error };
}





export function useVerifyAgent() {
    const navigate = useNavigate();
    const { mutate, data, error } = useMutation({
        mutationFn: (data) => postVerifyAgent(data),
        onSuccess: (response) => {
            toast.success('Successfully Verification');
            navigate('/loading');
        },
        onError: (error) => {
        }
    });
    return { mutate, data, error };
}

// export function useLoginPlayer() {
//     const navigate = useNavigate();
//     const { mutate: mutatePlayer, data, error } = useMutation({
//         mutationFn: (data) => postLoginPlayer(data),
//         onSuccess: (response) => {
//             localStorage.setItem('Access_Token', response.access_token);

//             toast.success('Successfully Login');
//             navigate('/cartella');
//         },
//         onError: (error) => {
//             toast.error('Login not Successful, Invalid credentials');
//         }
//     });
//     return { mutatePlayer, data, error };
// }


// export function useRegisterPlayer() {
//     const navigate = useNavigate();
//     const { mutate: mutatePlayer, data, error } = useMutation({
//         mutationFn: (data) => postRegisterPlayer(data),
//         onSuccess: (response) => {
//             localStorage.setItem('token', response?.token);
//             navigate('/player_verification');
//             toast.success('Successfully Registered');
//         },
//         onError: (error) => {
//             toast.error(error?.response?.data?.message);
//             console.log(error)
//         }
//     });
//     return { mutatePlayer, data, error }; car
// }

// export function useVerifyPlayer() {
//     const navigate = useNavigate();
//     const { mutate: mutatePlayer, data, error } = useMutation({
//         mutationFn: (data) => postVerifyPlayer(data),
//         onSuccess: (response) => {
//             toast.success('Successfully Verification');
//             navigate('/cartella');
//         },
//         onError: (error) => {
//         }
//     });
//     return { mutatePlayer, data, error };
// }
export const useNotifications = () => {
    const { isLoading, data } = useQuery({
        queryKey: 'notifications',
        queryFn: getNotifications
    });
    return { isLoading, data };
}

export function useNotifyRead() {
    const { mutate, data, error } = useMutation({
        mutationFn: (data) => postNotificationasread(data),
        onSuccess: (response) => {
            console.log(response);
        },
        onError: (error) => {
            console.log(error);
        }
    });
    return { mutate, data, error };
};

export function useNotifySend() {
    const { mutate: notify, data, error } = useMutation({
        mutationFn: (data) => postSendNotification(data),
        onSuccess: (response) => {
            console.log(response);
            toast.success(response?.message);
        },
        onError: (error) => {
            console.log(error);
        }
    });
    return { notify, data, error };
}

export function useToggleSuspend() {
    const { mutate: suspend, data, error } = useMutation({
        mutationFn: (data) => postToggleSuspend(data),
        onSuccess: (response) => {
            console.log(response);
            toast.success(response?.message);
        },
        onError: (error) => {
            console.log(error);
        }
    });
    return { suspend, data, error };
}


export function UseQrcode(qr) {
    const { isLoading, data } = useQuery({
        queryKey: ['qrcode', qr],
        queryFn: () => getQrcode(qr),
        enabled: !!qr,
    });
    return { isLoading, data };
}