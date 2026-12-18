export type NewsFullType = {
  id: string;
  title: string;
  author: string;
  contents: string;
  synopsis: string;
}

export type NewsDetailsType = Omit<NewsFullType, "contents">;

export type PasswordHeader = {
  id: string;
  domain: string;
}

export type PasswordDetails = {
  id: string;
  password: string;
  lastAccess: Date;
}