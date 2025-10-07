import { useTokenStore } from "../services/tokenStore";
import { api } from "./api";


/// Student 
export const postLogin = async (data) => {
    try {
        const response = await api.post('/auth/sign-in', data
            // ,{withCredentials: true,}
        );
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const logout = async (data) => {
    const token = localStorage.getItem('Refresh_Token');
    try {
        const response = await api.post(`/auth/logout`, data, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });
        console.log(response)
        return response?.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const getProfile = async () => {
    const token = useTokenStore.getState().accessToken;

    if (!token) {
        console.log(token)
        throw new Error('No access token available');
    }

    try {
        const response = await api.get('/profiles', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Failed to fetch profile:', error);
        throw error;
    }
};

export const postRegister = async (data) => {
    try {
        const response = await api.post('/auth/public-sign-up', data);
        return response.data;
    } catch (error) {
        throw error;
    }
}

/// Parent
export const postRegisterParent = async (data) => {
    try {
        const response = await api.post('auth/public-sign-up', data);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const postLoginParent = async (data) => {
    try {
        const response = await api.post('/auth/sign-in', data
            // ,{withCredentials: true,}
        );
        return response.data;
    } catch (error) {
        throw error;
    }
}
export const getProfileParent = async () => {

    try {
        const response = await api.get('/profiles');
        console.log(response)
        return response.data;
    } catch (error) {
        console.error('Failed to fetch profile:', error);
        throw error;
    }
};

///



export const ChangePassword = async (data) => {
    const session_id = localStorage.getItem('session_id');
    try {
        const response = await api.post(`/auth/change-password`, data, {
            headers: {
                'Authorization': `Bearer ${session_id}`,
            },
        });
        return response?.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const putEditProfile = async (data) => {
    const session_id = localStorage.getItem('session_id');
    try {
        const response = await api.put(`/users/profile`, data, {
            headers: {
                'Authorization': `Bearer ${session_id}`,
            },
        });
        return response?.data;
    } catch (error) {
        console.log(error)
        throw error;
    }
}
export const getBalanceHistory = async () => {
    const session_id = localStorage.getItem('session_id');
    try {
        const response = await api.get(`/users/balance-history?page=1&per_page=20`, {
            headers: {
                'Authorization': `Bearer ${session_id}`,
            },
        });
        console.log(response)
        return response?.data;
    } catch (error) {
        console.log(error)
        throw error;
    }
}

export const postRequestWithdrawal = async (data) => {
    const session_id = localStorage.getItem('session_id');
    try {
        const response = await api.post(`/users/withdrawals`, data, {
            headers: {
                'Authorization': `Bearer ${session_id}`,
            },
        });
        return response?.data;
    } catch (error) {
        console.log(error)
        throw error;
    }
}
export const getWithdrawal = async () => {
    const session_id = localStorage.getItem('session_id');
    try {
        const response = await api.get(`/users/withdrawals?page=1&per_page=20`, {
            headers: {
                'Authorization': `Bearer ${session_id}`,
            },
        });
        console.log(response)
        return response?.data;
    } catch (error) {
        console.log(error)
        throw error;
    }
}

export const postTransferFunds = async (data) => {
    const session_id = localStorage.getItem('session_id');
    try {
        const response = await api.post(`/users/transfer`, data, {
            headers: {
                'Authorization': `Bearer ${session_id}`,
            },
        });
        return response?.data;
    } catch (error) {
        console.log(error)
        throw error;
    }
}



export const check_username = async (data) => {
    try {
        const response = await api.post(`/v1/auth/check-username?username=${data}`, data);
        return response?.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const check_email = async (data) => {
    try {
        const response = await api.post(`/v1/auth/check-email?email=${data}`, data);
        return response?.data;
    } catch (error) {
        throw error;
    }
}

export const check_phone = async (data) => {
    try {
        const response = await api.post(`/v1/auth/check-phone?phone=${data}`, data);
        return response?.data;
    } catch (error) {
        throw error;
    }
}

export const postLoginAgent = async (data) => {
    try {
        const response = await api.post('/v1/auth/agent/login', data);
        return response.data;
    } catch (error) {
        throw error;
    }
}


export const postVerifyAgent = async (data) => {
    try {
        const { otp_token, otp } = data;
        const url = `/v1/auth/agent/verify?otp_token=${otp_token}&otp=${otp}`;
        console.log("Request URL:", url);
        const response = await api.post(url);
        return response.data;
    } catch (error) {
        console.error("Error in postVerifyAgent:", error.response?.data || error.message);
        throw error;
    }
}


// export const postLoginPlayer = async (data) => {
//     try {
//         const response = await api.post('/v1/players/login', data);
//         return response.data;
//     } catch (error) {
//         throw error;
//     }
// }
// export const postRegisterPlayer = async (data) => {
//     try {
//         const response = await api.post('/v1/players/pre-register', data);
//         return response.data;
//     } catch (error) {
//         throw error;
//     }
// }

// export const postVerifyPlayer = async (data) => {
//     try {
//         const { token, otp } = data;
//         const url = `/v1/players/verify-otp?token=${token}&otp=${otp}`;
//         console.log("Request URL:", url);
//         const response = await api.post(url);
//         return response.data;
//     } catch (error) {
//         console.error("Error in postVerifyPlayers:", error.response?.data || error.message);
//         throw error;
//     }
// }


export const postNotificationasread = async (data) => {
    const token = localStorage.getItem('accessToken');

    try {
        const response = await api.post(`/v1/auth/mark-notification-as-read?notification_id=${data}`, {}, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });
        return response?.data;
    } catch (error) {
        console.log(error)
        const Refresh_Token = localStorage.getItem('refreshToken');
        if (Refresh_Token && error?.status == 403) {
            try {
                const response = await api.post(`/v1/auth/refresh`, {}, {
                    headers: {
                        'Authorization': `Bearer ${Refresh_Token}`,
                    },
                });
                if (response?.data) {
                    console.log(response.data);
                    localStorage.setItem('accessToken', response.data.access_token);
                    if (response.data.refresh_token) {
                        localStorage.setItem('refreshToken', response.data.refresh_token);
                    }
                }
                return response.data;
            }
            catch (error) {
                throw error;

            }
        }
    }
};

export const postSendNotification = async (data) => {
    const token = localStorage.getItem('Access_Token');

    try {
        const response = await api.post(`/v1/admin/send-notification`, data, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });
        return response?.data;
    } catch (error) {
        console.log(error)
        const Refresh_Token = localStorage.getItem('Refresh_Token');
        if (Refresh_Token && error?.status == 403) {
            try {
                const response = await api.post(`/v1/auth/refresh`, {}, {
                    headers: {
                        'Authorization': `Bearer ${Refresh_Token}`,
                    },
                });
                if (response?.data) {
                    console.log(response.data);
                    localStorage.setItem('accessToken', response.data.access_token);
                    if (response.data.refresh_token) {
                        localStorage.setItem('refreshToken', response.data.refresh_token);
                    }
                }
                return response.data;
            }
            catch (error) {
                throw error;

            }
        }
    }
}

export const postToggleSuspend = async (data) => {
    const token = localStorage.getItem('Access_Token');

    try {
        const response = await api.put(`v1/admin/toggle-suspend-agent?username=${data}`, {}, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });
        return response?.data;
    } catch (error) {
        console.log(error)
        const Refresh_Token = localStorage.getItem('Refresh_Token');
        if (Refresh_Token && error?.status == 403) {
            try {
                const response = await api.post(`/v1/auth/refresh`, {}, {
                    headers: {
                        'Authorization': `Bearer ${Refresh_Token}`,
                    },
                });
                if (response?.data) {
                    console.log(response.data);
                    localStorage.setItem('accessToken', response.data.access_token);
                    if (response.data.refresh_token) {
                        localStorage.setItem('refreshToken', response.data.refresh_token);
                    }
                }
                return response.data;
            }
            catch (error) {
                throw error;

            }
        }
    }
}

export const getQrcode = async (data) => {
    try {
        const response = await api.get(`v1/auth/qr?short_code=${data}`,
            {
                responseType: "blob",
            });
        console.log(response)
        return response.data;
    } catch (error) {
        console.log(error)
    }
}

