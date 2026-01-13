import type { SignalData } from 'simple-peer';

export interface User {
  id: string;
  name: string;
  avatar?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
  isSelf: boolean;
}

export interface PeerSignalPayload {
  signal: SignalData;
  callerID: string;
}

export interface MeetingDetails {
  id: string;
  created_at: string;
  title?: string;
}

export enum ConnectionStatus {
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  DISCONNECTED = 'DISCONNECTED',
  FAILED = 'FAILED'
}