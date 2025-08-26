export interface QueryResult<T> {
  rows: T[];
  rowCount: number;
}

export interface DatabaseError {
  message: string;
  code?: string;
}
