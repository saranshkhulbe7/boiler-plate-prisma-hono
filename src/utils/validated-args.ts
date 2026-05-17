import { z } from "zod";

export function validatedArgs<TSchema extends z.ZodTypeAny>(schema: TSchema) {
  return function <TResult, TOptions = unknown>(
    fn: (
      input: z.output<TSchema>,
      options?: TOptions,
    ) => TResult | Promise<TResult>,
  ) {
    return (
      rawInput: z.input<TSchema>,
      options?: TOptions,
    ): TResult | Promise<TResult> => {
      const parsedInput = schema.parse(rawInput);

      return fn(parsedInput, options);
    };
  };
}
