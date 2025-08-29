import axios from 'axios';
import { SendFlexMessageRequest, SendFlexMessageResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const sendFlexMessage = async (
  data: SendFlexMessageRequest
): Promise<SendFlexMessageResponse> => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/send-flex-message`,
      data
    );
    return {
      success: true,
      message: response.data.message || 'ส่งบิลสำเร็จ',
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 403) {
      return {
        success: false,
        error: 'ไม่สามารถส่งได้: ผู้ใช้นี้บล็อก/ยกเลิกเพื่อน',
      };
    }

    return {
      success: false,
      error: axios.isAxiosError(error)
        ? error.response?.data?.message || 'เกิดข้อผิดพลาดในการส่งบิล'
        : 'เกิดข้อผิดพลาดในการส่งบิล',
    };
  }
};
