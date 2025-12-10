import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  JwtResponseDto,
  RegisterUserRequestDto,
  RegisterUserResponseDto,
  ResultAnnouncerResponseDto,
  TicketBody,
  TicketListByUser,
  TokenRequestDto,
  TypedNumbers,
} from '../models/models';

let ticket = <TicketBody>{};
let lotteryResults = <ResultAnnouncerResponseDto>{};
let registerResult = <RegisterUserResponseDto>{};
let loginResult = <JwtResponseDto>{};
let registration = <RegisterUserRequestDto>{};

export const useApi = () => {
  const navigate = useNavigate();
  const [postRequestError, setPostRequestError] = useState(false);
  const [getRequestError, setGetRequestError] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [allTickets, setAllTickets] = useState<TicketListByUser[]>([]);
  const apiClient = axios.create({
    baseURL: '/',
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
  });
  apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        navigate('/login');
      }
      return Promise.reject(error);
    },
  );

  const sendNumbers = async (numbers: TypedNumbers) => {
    setPostRequestError(false);
    try {
      const response = await axios.post('/api/inputNumbers', numbers);
      ticket = response.data;
      navigate('/ticket');
    } catch (error) {
      setPostRequestError(true);
    }
  };

  const getResults = async (ticketId: string) => {
    setGetRequestError(false);
    try {
      const response = await axios.get(`/api/result/${ticketId}`);
      const { responseDto, message } = response.data;

      if (!responseDto) {
        setGetRequestError(message ?? 'Result not available yet');
        return;
      }
      lotteryResults = response.data;
      navigate('/checkResults/results');
    } catch (error: any) {
      if (error.response?.data?.message) {
        setGetRequestError(error.response.data.message);
      }
    }
  };

  const getAllTickets = async () => {
    setGetRequestError(false);
    try {
      const response = await axios.get('/api/result');
      setAllTickets(response.data);
    } catch (error) {
      setGetRequestError(true);
    }
  };
  const register = async (email: string, password: string) => {
    setPostRequestError(false);
    try {
      const body: RegisterUserRequestDto = { email, password };
      const response = await axios.post('/api/register', body);
      registerResult = response.data;
      registration = body;
    } catch (error: any) {
      setPostRequestError(true);
      throw error;
    }
  };
  const login = async (email: string, password: string) => {
    setLoginError(null);
    try {
      const body: TokenRequestDto = { login: email, password };

      const response = await axios.post<JwtResponseDto>('/api/token', body, {
        withCredentials: true,
      });
      navigate('/play');

      loginResult = response.data;
      return response.data;
    } catch (error: any) {
      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        'Something went wrong';

      setLoginError(backendMessage);
      throw error;
    }
  };
  return {
    sendNumbers,
    getResults,
    register,
    login,
    getAllTickets,
    postRequestError,
    getRequestError,
    loginError,
    ticket,
    allTickets,
    registration,
    registerResult,
    loginResult,
    lotteryResults,
    isLoggedIn,
    setIsLoggedIn,
  };
};
