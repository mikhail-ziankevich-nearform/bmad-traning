export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

export interface ApiError {
  code: string
  message: string
}

export interface ApiErrorResponse {
  error: ApiError
}

export interface SessionResponse {
  token: string
}

export interface TodoResponse {
  todo: Todo
}

export interface TodoListResponse {
  todos: Todo[]
}
