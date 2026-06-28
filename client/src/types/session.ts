export type SessionState = "connecting" | "qr" | "open" | "logged_out";

export type SessionInfo = {
  id: string;
  name: string;
  client_id?: string;
  avatar?: string;
  jid: string;
  state: SessionState;
  paired: boolean;
  api_key?: string;
  sip_user?: string;
  sip_pass?: string;
  sip_url?: string;
};
