export interface Amenity {
  title: string;
  description: string;
  iconName: string;
}

export interface Quote {
  text: string;
  source: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
