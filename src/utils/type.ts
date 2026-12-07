export type BookFeatureProps = {
  id: string
  title: string,
  author: string,
  genre: string,
  rating: number,
  coverUrl: string,
  coverColor: string,
  description: string,
  totalCopies: number,
  availableCopies: number,
  videoUrl: string,
  summary: string
}

export interface BookFormInputs {
  title: string;
  author: string;
  genre: string;
  bookVideo: string;
  bookPrimaryColor: string;
  bookImage: string;
  bookPdf: string;
  totalNumberOfBooks: string;
  description: string;
}

export type ToastType = {
  text: string,
  color: 'success' | 'error',
  timeWait?: number,
  pauseOnHover?: boolean;
  onClose: () => void
}

export enum AxiosMethodEnum {
  post = 'POST',
  get = 'GET',
  delete = 'DELETE',
  put = 'PUT',
  patch = 'PATCH',
}