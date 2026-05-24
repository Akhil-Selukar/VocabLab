import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  MutationFunction,
  QueryFunction,
  QueryKey,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult,
} from "@tanstack/react-query";

import type {
  CreateLanguageBody,
  ErrorResponse,
  HealthStatus,
  Language,
  ListWordsParams,
  UpdateWordBody,
  Word,
} from "./api.schemas";

import { customFetch } from "../custom-fetch";
import type { ErrorType, BodyType } from "../custom-fetch";

type AwaitedInput<T> = PromiseLike<T> | T;

type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];

export const getHealthCheckUrl = () => {
  return `/api/healthz`;
};

/**
 * @summary Health check
 */
export const healthCheck = async (
  options?: RequestInit,
): Promise<HealthStatus> => {
  return customFetch<HealthStatus>(getHealthCheckUrl(), {
    ...options,
    method: "GET",
  });
};

export const getHealthCheckQueryKey = () => {
  return [`/api/healthz`] as const;
};

export const getHealthCheckQueryOptions = <
  TData = Awaited<ReturnType<typeof healthCheck>>,
  TError = ErrorType<unknown>,
>(options?: {
  query?: UseQueryOptions<
    Awaited<ReturnType<typeof healthCheck>>,
    TError,
    TData
  >;
  request?: SecondParameter<typeof customFetch>;
}) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getHealthCheckQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof healthCheck>>> = ({
    signal,
  }) => healthCheck({ signal, ...requestOptions });

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof healthCheck>>,
    TError,
    TData
  > & { queryKey: QueryKey };
};

export type HealthCheckQueryResult = NonNullable<
  Awaited<ReturnType<typeof healthCheck>>
>;
export type HealthCheckQueryError = ErrorType<unknown>;

/**
 * @summary Health check
 */

export function useHealthCheck<
  TData = Awaited<ReturnType<typeof healthCheck>>,
  TError = ErrorType<unknown>,
>(options?: {
  query?: UseQueryOptions<
    Awaited<ReturnType<typeof healthCheck>>,
    TError,
    TData
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & { queryKey: QueryKey } {
  const queryOptions = getHealthCheckQueryOptions(options);

  const query = useQuery(queryOptions) as UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
  };

  return { ...query, queryKey: queryOptions.queryKey };
}

export const getListLanguagesUrl = () => {
  return `/api/languages`;
};

/**
 * @summary List all languages
 */
export const listLanguages = async (
  options?: RequestInit,
): Promise<Language[]> => {
  return customFetch<Language[]>(getListLanguagesUrl(), {
    ...options,
    method: "GET",
  });
};

export const getListLanguagesQueryKey = () => {
  return [`/api/languages`] as const;
};

export const getListLanguagesQueryOptions = <
  TData = Awaited<ReturnType<typeof listLanguages>>,
  TError = ErrorType<unknown>,
>(options?: {
  query?: UseQueryOptions<
    Awaited<ReturnType<typeof listLanguages>>,
    TError,
    TData
  >;
  request?: SecondParameter<typeof customFetch>;
}) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListLanguagesQueryKey();

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listLanguages>>> = ({
    signal,
  }) => listLanguages({ signal, ...requestOptions });

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listLanguages>>,
    TError,
    TData
  > & { queryKey: QueryKey };
};

export type ListLanguagesQueryResult = NonNullable<
  Awaited<ReturnType<typeof listLanguages>>
>;
export type ListLanguagesQueryError = ErrorType<unknown>;

/**
 * @summary List all languages
 */

export function useListLanguages<
  TData = Awaited<ReturnType<typeof listLanguages>>,
  TError = ErrorType<unknown>,
>(options?: {
  query?: UseQueryOptions<
    Awaited<ReturnType<typeof listLanguages>>,
    TError,
    TData
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & { queryKey: QueryKey } {
  const queryOptions = getListLanguagesQueryOptions(options);

  const query = useQuery(queryOptions) as UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
  };

  return { ...query, queryKey: queryOptions.queryKey };
}

export const getCreateLanguageUrl = () => {
  return `/api/languages`;
};

/**
 * @summary Create a new language
 */
export const createLanguage = async (
  createLanguageBody: CreateLanguageBody,
  options?: RequestInit,
): Promise<Language> => {
  return customFetch<Language>(getCreateLanguageUrl(), {
    ...options,
    method: "POST",
    headers: { "Content-Type": "application/json", ...options?.headers },
    body: JSON.stringify(createLanguageBody),
  });
};

export const getCreateLanguageMutationOptions = <
  TError = ErrorType<ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createLanguage>>,
    TError,
    { data: BodyType<CreateLanguageBody> },
    TContext
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof createLanguage>>,
  TError,
  { data: BodyType<CreateLanguageBody> },
  TContext
> => {
  const mutationKey = ["createLanguage"];
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof createLanguage>>,
    { data: BodyType<CreateLanguageBody> }
  > = (props) => {
    const { data } = props ?? {};

    return createLanguage(data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type CreateLanguageMutationResult = NonNullable<
  Awaited<ReturnType<typeof createLanguage>>
>;
export type CreateLanguageMutationBody = BodyType<CreateLanguageBody>;
export type CreateLanguageMutationError = ErrorType<ErrorResponse>;

/**
 * @summary Create a new language
 */
export const useCreateLanguage = <
  TError = ErrorType<ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof createLanguage>>,
    TError,
    { data: BodyType<CreateLanguageBody> },
    TContext
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseMutationResult<
  Awaited<ReturnType<typeof createLanguage>>,
  TError,
  { data: BodyType<CreateLanguageBody> },
  TContext
> => {
  return useMutation(getCreateLanguageMutationOptions(options));
};

export const getDeleteLanguageUrl = (id: string) => {
  return `/api/languages/${id}`;
};

/**
 * @summary Delete a language and all its words
 */
export const deleteLanguage = async (
  id: string,
  options?: RequestInit,
): Promise<void> => {
  return customFetch<void>(getDeleteLanguageUrl(id), {
    ...options,
    method: "DELETE",
  });
};

export const getDeleteLanguageMutationOptions = <
  TError = ErrorType<ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteLanguage>>,
    TError,
    { id: string },
    TContext
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteLanguage>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationKey = ["deleteLanguage"];
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteLanguage>>,
    { id: string }
  > = (props) => {
    const { id } = props ?? {};

    return deleteLanguage(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteLanguageMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteLanguage>>
>;

export type DeleteLanguageMutationError = ErrorType<ErrorResponse>;

/**
 * @summary Delete a language and all its words
 */
export const useDeleteLanguage = <
  TError = ErrorType<ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteLanguage>>,
    TError,
    { id: string },
    TContext
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseMutationResult<
  Awaited<ReturnType<typeof deleteLanguage>>,
  TError,
  { id: string },
  TContext
> => {
  return useMutation(getDeleteLanguageMutationOptions(options));
};

export const getListWordsUrl = (params?: ListWordsParams) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined) {
      normalizedParams.append(key, value === null ? "null" : value.toString());
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0
    ? `/api/words?${stringifiedParams}`
    : `/api/words`;
};

/**
 * @summary List vocabulary words, optionally filtered by language
 */
export const listWords = async (
  params?: ListWordsParams,
  options?: RequestInit,
): Promise<Word[]> => {
  return customFetch<Word[]>(getListWordsUrl(params), {
    ...options,
    method: "GET",
  });
};

export const getListWordsQueryKey = (params?: ListWordsParams) => {
  return [`/api/words`, ...(params ? [params] : [])] as const;
};

export const getListWordsQueryOptions = <
  TData = Awaited<ReturnType<typeof listWords>>,
  TError = ErrorType<unknown>,
>(
  params?: ListWordsParams,
  options?: {
    query?: UseQueryOptions<
      Awaited<ReturnType<typeof listWords>>,
      TError,
      TData
    >;
    request?: SecondParameter<typeof customFetch>;
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};

  const queryKey = queryOptions?.queryKey ?? getListWordsQueryKey(params);

  const queryFn: QueryFunction<Awaited<ReturnType<typeof listWords>>> = ({
    signal,
  }) => listWords(params, { signal, ...requestOptions });

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof listWords>>,
    TError,
    TData
  > & { queryKey: QueryKey };
};

export type ListWordsQueryResult = NonNullable<
  Awaited<ReturnType<typeof listWords>>
>;
export type ListWordsQueryError = ErrorType<unknown>;

/**
 * @summary List vocabulary words, optionally filtered by language
 */

export function useListWords<
  TData = Awaited<ReturnType<typeof listWords>>,
  TError = ErrorType<unknown>,
>(
  params?: ListWordsParams,
  options?: {
    query?: UseQueryOptions<
      Awaited<ReturnType<typeof listWords>>,
      TError,
      TData
    >;
    request?: SecondParameter<typeof customFetch>;
  },
): UseQueryResult<TData, TError> & { queryKey: QueryKey } {
  const queryOptions = getListWordsQueryOptions(params, options);

  const query = useQuery(queryOptions) as UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
  };

  return { ...query, queryKey: queryOptions.queryKey };
}

export const getUpdateWordUrl = (id: string) => {
  return `/api/words/${id}`;
};

/**
 * @summary Update a word's notes
 */
export const updateWord = async (
  id: string,
  updateWordBody: UpdateWordBody,
  options?: RequestInit,
): Promise<Word> => {
  return customFetch<Word>(getUpdateWordUrl(id), {
    ...options,
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...options?.headers },
    body: JSON.stringify(updateWordBody),
  });
};

export const getUpdateWordMutationOptions = <
  TError = ErrorType<ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateWord>>,
    TError,
    { id: string; data: BodyType<UpdateWordBody> },
    TContext
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof updateWord>>,
  TError,
  { id: string; data: BodyType<UpdateWordBody> },
  TContext
> => {
  const mutationKey = ["updateWord"];
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof updateWord>>,
    { id: string; data: BodyType<UpdateWordBody> }
  > = (props) => {
    const { id, data } = props ?? {};

    return updateWord(id, data, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type UpdateWordMutationResult = NonNullable<
  Awaited<ReturnType<typeof updateWord>>
>;
export type UpdateWordMutationBody = BodyType<UpdateWordBody>;
export type UpdateWordMutationError = ErrorType<ErrorResponse>;

/**
 * @summary Update a word's notes
 */
export const useUpdateWord = <
  TError = ErrorType<ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof updateWord>>,
    TError,
    { id: string; data: BodyType<UpdateWordBody> },
    TContext
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseMutationResult<
  Awaited<ReturnType<typeof updateWord>>,
  TError,
  { id: string; data: BodyType<UpdateWordBody> },
  TContext
> => {
  return useMutation(getUpdateWordMutationOptions(options));
};

export const getDeleteWordUrl = (id: string) => {
  return `/api/words/${id}`;
};

/**
 * @summary Delete a vocabulary word
 */
export const deleteWord = async (
  id: string,
  options?: RequestInit,
): Promise<void> => {
  return customFetch<void>(getDeleteWordUrl(id), {
    ...options,
    method: "DELETE",
  });
};

export const getDeleteWordMutationOptions = <
  TError = ErrorType<ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteWord>>,
    TError,
    { id: string },
    TContext
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseMutationOptions<
  Awaited<ReturnType<typeof deleteWord>>,
  TError,
  { id: string },
  TContext
> => {
  const mutationKey = ["deleteWord"];
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation &&
      "mutationKey" in options.mutation &&
      options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<
    Awaited<ReturnType<typeof deleteWord>>,
    { id: string }
  > = (props) => {
    const { id } = props ?? {};

    return deleteWord(id, requestOptions);
  };

  return { mutationFn, ...mutationOptions };
};

export type DeleteWordMutationResult = NonNullable<
  Awaited<ReturnType<typeof deleteWord>>
>;

export type DeleteWordMutationError = ErrorType<ErrorResponse>;

/**
 * @summary Delete a vocabulary word
 */
export const useDeleteWord = <
  TError = ErrorType<ErrorResponse>,
  TContext = unknown,
>(options?: {
  mutation?: UseMutationOptions<
    Awaited<ReturnType<typeof deleteWord>>,
    TError,
    { id: string },
    TContext
  >;
  request?: SecondParameter<typeof customFetch>;
}): UseMutationResult<
  Awaited<ReturnType<typeof deleteWord>>,
  TError,
  { id: string },
  TContext
> => {
  return useMutation(getDeleteWordMutationOptions(options));
};
