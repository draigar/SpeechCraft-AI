
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model SpeechLog
 * 
 */
export type SpeechLog = $Result.DefaultSelection<Prisma.$SpeechLogPayload>
/**
 * Model ChallengeProgress
 * 
 */
export type ChallengeProgress = $Result.DefaultSelection<Prisma.$ChallengeProgressPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.speechLog`: Exposes CRUD operations for the **SpeechLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SpeechLogs
    * const speechLogs = await prisma.speechLog.findMany()
    * ```
    */
  get speechLog(): Prisma.SpeechLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.challengeProgress`: Exposes CRUD operations for the **ChallengeProgress** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ChallengeProgresses
    * const challengeProgresses = await prisma.challengeProgress.findMany()
    * ```
    */
  get challengeProgress(): Prisma.ChallengeProgressDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.9.1
   * Query Engine version: e922089b7d7502aff4249d5da3420f6fa55fc6ad
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    SpeechLog: 'SpeechLog',
    ChallengeProgress: 'ChallengeProgress'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "speechLog" | "challengeProgress"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      SpeechLog: {
        payload: Prisma.$SpeechLogPayload<ExtArgs>
        fields: Prisma.SpeechLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SpeechLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SpeechLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload>
          }
          findFirst: {
            args: Prisma.SpeechLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SpeechLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload>
          }
          findMany: {
            args: Prisma.SpeechLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload>[]
          }
          create: {
            args: Prisma.SpeechLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload>
          }
          createMany: {
            args: Prisma.SpeechLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SpeechLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload>[]
          }
          delete: {
            args: Prisma.SpeechLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload>
          }
          update: {
            args: Prisma.SpeechLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload>
          }
          deleteMany: {
            args: Prisma.SpeechLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SpeechLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SpeechLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload>[]
          }
          upsert: {
            args: Prisma.SpeechLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SpeechLogPayload>
          }
          aggregate: {
            args: Prisma.SpeechLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSpeechLog>
          }
          groupBy: {
            args: Prisma.SpeechLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<SpeechLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.SpeechLogCountArgs<ExtArgs>
            result: $Utils.Optional<SpeechLogCountAggregateOutputType> | number
          }
        }
      }
      ChallengeProgress: {
        payload: Prisma.$ChallengeProgressPayload<ExtArgs>
        fields: Prisma.ChallengeProgressFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ChallengeProgressFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ChallengeProgressFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload>
          }
          findFirst: {
            args: Prisma.ChallengeProgressFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ChallengeProgressFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload>
          }
          findMany: {
            args: Prisma.ChallengeProgressFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload>[]
          }
          create: {
            args: Prisma.ChallengeProgressCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload>
          }
          createMany: {
            args: Prisma.ChallengeProgressCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ChallengeProgressCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload>[]
          }
          delete: {
            args: Prisma.ChallengeProgressDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload>
          }
          update: {
            args: Prisma.ChallengeProgressUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload>
          }
          deleteMany: {
            args: Prisma.ChallengeProgressDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ChallengeProgressUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ChallengeProgressUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload>[]
          }
          upsert: {
            args: Prisma.ChallengeProgressUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ChallengeProgressPayload>
          }
          aggregate: {
            args: Prisma.ChallengeProgressAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChallengeProgress>
          }
          groupBy: {
            args: Prisma.ChallengeProgressGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChallengeProgressGroupByOutputType>[]
          }
          count: {
            args: Prisma.ChallengeProgressCountArgs<ExtArgs>
            result: $Utils.Optional<ChallengeProgressCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    speechLog?: SpeechLogOmit
    challengeProgress?: ChallengeProgressOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    logs: number
    challenges: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    logs?: boolean | UserCountOutputTypeCountLogsArgs
    challenges?: boolean | UserCountOutputTypeCountChallengesArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SpeechLogWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountChallengesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChallengeProgressWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    guidePersona: string | null
    createdAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    guidePersona: string | null
    createdAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    guidePersona: number
    createdAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    guidePersona?: true
    createdAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    guidePersona?: true
    createdAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    guidePersona?: true
    createdAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string
    guidePersona: string
    createdAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    guidePersona?: boolean
    createdAt?: boolean
    logs?: boolean | User$logsArgs<ExtArgs>
    challenges?: boolean | User$challengesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    guidePersona?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    guidePersona?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    guidePersona?: boolean
    createdAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "guidePersona" | "createdAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    logs?: boolean | User$logsArgs<ExtArgs>
    challenges?: boolean | User$challengesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      logs: Prisma.$SpeechLogPayload<ExtArgs>[]
      challenges: Prisma.$ChallengeProgressPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      guidePersona: string
      createdAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    logs<T extends User$logsArgs<ExtArgs> = {}>(args?: Subset<T, User$logsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    challenges<T extends User$challengesArgs<ExtArgs> = {}>(args?: Subset<T, User$challengesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly guidePersona: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.logs
   */
  export type User$logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    where?: SpeechLogWhereInput
    orderBy?: SpeechLogOrderByWithRelationInput | SpeechLogOrderByWithRelationInput[]
    cursor?: SpeechLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SpeechLogScalarFieldEnum | SpeechLogScalarFieldEnum[]
  }

  /**
   * User.challenges
   */
  export type User$challengesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    where?: ChallengeProgressWhereInput
    orderBy?: ChallengeProgressOrderByWithRelationInput | ChallengeProgressOrderByWithRelationInput[]
    cursor?: ChallengeProgressWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChallengeProgressScalarFieldEnum | ChallengeProgressScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model SpeechLog
   */

  export type AggregateSpeechLog = {
    _count: SpeechLogCountAggregateOutputType | null
    _min: SpeechLogMinAggregateOutputType | null
    _max: SpeechLogMaxAggregateOutputType | null
  }

  export type SpeechLogMinAggregateOutputType = {
    id: string | null
    userId: string | null
    modeType: string | null
    modeName: string | null
    userInputText: string | null
    botOutputText: string | null
    timestamp: Date | null
  }

  export type SpeechLogMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    modeType: string | null
    modeName: string | null
    userInputText: string | null
    botOutputText: string | null
    timestamp: Date | null
  }

  export type SpeechLogCountAggregateOutputType = {
    id: number
    userId: number
    modeType: number
    modeName: number
    userInputText: number
    botOutputText: number
    timestamp: number
    _all: number
  }


  export type SpeechLogMinAggregateInputType = {
    id?: true
    userId?: true
    modeType?: true
    modeName?: true
    userInputText?: true
    botOutputText?: true
    timestamp?: true
  }

  export type SpeechLogMaxAggregateInputType = {
    id?: true
    userId?: true
    modeType?: true
    modeName?: true
    userInputText?: true
    botOutputText?: true
    timestamp?: true
  }

  export type SpeechLogCountAggregateInputType = {
    id?: true
    userId?: true
    modeType?: true
    modeName?: true
    userInputText?: true
    botOutputText?: true
    timestamp?: true
    _all?: true
  }

  export type SpeechLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SpeechLog to aggregate.
     */
    where?: SpeechLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SpeechLogs to fetch.
     */
    orderBy?: SpeechLogOrderByWithRelationInput | SpeechLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SpeechLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SpeechLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SpeechLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SpeechLogs
    **/
    _count?: true | SpeechLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SpeechLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SpeechLogMaxAggregateInputType
  }

  export type GetSpeechLogAggregateType<T extends SpeechLogAggregateArgs> = {
        [P in keyof T & keyof AggregateSpeechLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSpeechLog[P]>
      : GetScalarType<T[P], AggregateSpeechLog[P]>
  }




  export type SpeechLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SpeechLogWhereInput
    orderBy?: SpeechLogOrderByWithAggregationInput | SpeechLogOrderByWithAggregationInput[]
    by: SpeechLogScalarFieldEnum[] | SpeechLogScalarFieldEnum
    having?: SpeechLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SpeechLogCountAggregateInputType | true
    _min?: SpeechLogMinAggregateInputType
    _max?: SpeechLogMaxAggregateInputType
  }

  export type SpeechLogGroupByOutputType = {
    id: string
    userId: string
    modeType: string
    modeName: string
    userInputText: string | null
    botOutputText: string | null
    timestamp: Date
    _count: SpeechLogCountAggregateOutputType | null
    _min: SpeechLogMinAggregateOutputType | null
    _max: SpeechLogMaxAggregateOutputType | null
  }

  type GetSpeechLogGroupByPayload<T extends SpeechLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SpeechLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SpeechLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SpeechLogGroupByOutputType[P]>
            : GetScalarType<T[P], SpeechLogGroupByOutputType[P]>
        }
      >
    >


  export type SpeechLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    modeType?: boolean
    modeName?: boolean
    userInputText?: boolean
    botOutputText?: boolean
    timestamp?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["speechLog"]>

  export type SpeechLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    modeType?: boolean
    modeName?: boolean
    userInputText?: boolean
    botOutputText?: boolean
    timestamp?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["speechLog"]>

  export type SpeechLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    modeType?: boolean
    modeName?: boolean
    userInputText?: boolean
    botOutputText?: boolean
    timestamp?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["speechLog"]>

  export type SpeechLogSelectScalar = {
    id?: boolean
    userId?: boolean
    modeType?: boolean
    modeName?: boolean
    userInputText?: boolean
    botOutputText?: boolean
    timestamp?: boolean
  }

  export type SpeechLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "modeType" | "modeName" | "userInputText" | "botOutputText" | "timestamp", ExtArgs["result"]["speechLog"]>
  export type SpeechLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SpeechLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SpeechLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SpeechLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SpeechLog"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      modeType: string
      modeName: string
      userInputText: string | null
      botOutputText: string | null
      timestamp: Date
    }, ExtArgs["result"]["speechLog"]>
    composites: {}
  }

  type SpeechLogGetPayload<S extends boolean | null | undefined | SpeechLogDefaultArgs> = $Result.GetResult<Prisma.$SpeechLogPayload, S>

  type SpeechLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SpeechLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SpeechLogCountAggregateInputType | true
    }

  export interface SpeechLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SpeechLog'], meta: { name: 'SpeechLog' } }
    /**
     * Find zero or one SpeechLog that matches the filter.
     * @param {SpeechLogFindUniqueArgs} args - Arguments to find a SpeechLog
     * @example
     * // Get one SpeechLog
     * const speechLog = await prisma.speechLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SpeechLogFindUniqueArgs>(args: SelectSubset<T, SpeechLogFindUniqueArgs<ExtArgs>>): Prisma__SpeechLogClient<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SpeechLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SpeechLogFindUniqueOrThrowArgs} args - Arguments to find a SpeechLog
     * @example
     * // Get one SpeechLog
     * const speechLog = await prisma.speechLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SpeechLogFindUniqueOrThrowArgs>(args: SelectSubset<T, SpeechLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SpeechLogClient<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SpeechLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SpeechLogFindFirstArgs} args - Arguments to find a SpeechLog
     * @example
     * // Get one SpeechLog
     * const speechLog = await prisma.speechLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SpeechLogFindFirstArgs>(args?: SelectSubset<T, SpeechLogFindFirstArgs<ExtArgs>>): Prisma__SpeechLogClient<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SpeechLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SpeechLogFindFirstOrThrowArgs} args - Arguments to find a SpeechLog
     * @example
     * // Get one SpeechLog
     * const speechLog = await prisma.speechLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SpeechLogFindFirstOrThrowArgs>(args?: SelectSubset<T, SpeechLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__SpeechLogClient<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SpeechLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SpeechLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SpeechLogs
     * const speechLogs = await prisma.speechLog.findMany()
     * 
     * // Get first 10 SpeechLogs
     * const speechLogs = await prisma.speechLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const speechLogWithIdOnly = await prisma.speechLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SpeechLogFindManyArgs>(args?: SelectSubset<T, SpeechLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SpeechLog.
     * @param {SpeechLogCreateArgs} args - Arguments to create a SpeechLog.
     * @example
     * // Create one SpeechLog
     * const SpeechLog = await prisma.speechLog.create({
     *   data: {
     *     // ... data to create a SpeechLog
     *   }
     * })
     * 
     */
    create<T extends SpeechLogCreateArgs>(args: SelectSubset<T, SpeechLogCreateArgs<ExtArgs>>): Prisma__SpeechLogClient<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SpeechLogs.
     * @param {SpeechLogCreateManyArgs} args - Arguments to create many SpeechLogs.
     * @example
     * // Create many SpeechLogs
     * const speechLog = await prisma.speechLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SpeechLogCreateManyArgs>(args?: SelectSubset<T, SpeechLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SpeechLogs and returns the data saved in the database.
     * @param {SpeechLogCreateManyAndReturnArgs} args - Arguments to create many SpeechLogs.
     * @example
     * // Create many SpeechLogs
     * const speechLog = await prisma.speechLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SpeechLogs and only return the `id`
     * const speechLogWithIdOnly = await prisma.speechLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SpeechLogCreateManyAndReturnArgs>(args?: SelectSubset<T, SpeechLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SpeechLog.
     * @param {SpeechLogDeleteArgs} args - Arguments to delete one SpeechLog.
     * @example
     * // Delete one SpeechLog
     * const SpeechLog = await prisma.speechLog.delete({
     *   where: {
     *     // ... filter to delete one SpeechLog
     *   }
     * })
     * 
     */
    delete<T extends SpeechLogDeleteArgs>(args: SelectSubset<T, SpeechLogDeleteArgs<ExtArgs>>): Prisma__SpeechLogClient<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SpeechLog.
     * @param {SpeechLogUpdateArgs} args - Arguments to update one SpeechLog.
     * @example
     * // Update one SpeechLog
     * const speechLog = await prisma.speechLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SpeechLogUpdateArgs>(args: SelectSubset<T, SpeechLogUpdateArgs<ExtArgs>>): Prisma__SpeechLogClient<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SpeechLogs.
     * @param {SpeechLogDeleteManyArgs} args - Arguments to filter SpeechLogs to delete.
     * @example
     * // Delete a few SpeechLogs
     * const { count } = await prisma.speechLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SpeechLogDeleteManyArgs>(args?: SelectSubset<T, SpeechLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SpeechLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SpeechLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SpeechLogs
     * const speechLog = await prisma.speechLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SpeechLogUpdateManyArgs>(args: SelectSubset<T, SpeechLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SpeechLogs and returns the data updated in the database.
     * @param {SpeechLogUpdateManyAndReturnArgs} args - Arguments to update many SpeechLogs.
     * @example
     * // Update many SpeechLogs
     * const speechLog = await prisma.speechLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SpeechLogs and only return the `id`
     * const speechLogWithIdOnly = await prisma.speechLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SpeechLogUpdateManyAndReturnArgs>(args: SelectSubset<T, SpeechLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SpeechLog.
     * @param {SpeechLogUpsertArgs} args - Arguments to update or create a SpeechLog.
     * @example
     * // Update or create a SpeechLog
     * const speechLog = await prisma.speechLog.upsert({
     *   create: {
     *     // ... data to create a SpeechLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SpeechLog we want to update
     *   }
     * })
     */
    upsert<T extends SpeechLogUpsertArgs>(args: SelectSubset<T, SpeechLogUpsertArgs<ExtArgs>>): Prisma__SpeechLogClient<$Result.GetResult<Prisma.$SpeechLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SpeechLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SpeechLogCountArgs} args - Arguments to filter SpeechLogs to count.
     * @example
     * // Count the number of SpeechLogs
     * const count = await prisma.speechLog.count({
     *   where: {
     *     // ... the filter for the SpeechLogs we want to count
     *   }
     * })
    **/
    count<T extends SpeechLogCountArgs>(
      args?: Subset<T, SpeechLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SpeechLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SpeechLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SpeechLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SpeechLogAggregateArgs>(args: Subset<T, SpeechLogAggregateArgs>): Prisma.PrismaPromise<GetSpeechLogAggregateType<T>>

    /**
     * Group by SpeechLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SpeechLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SpeechLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SpeechLogGroupByArgs['orderBy'] }
        : { orderBy?: SpeechLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SpeechLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSpeechLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SpeechLog model
   */
  readonly fields: SpeechLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SpeechLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SpeechLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SpeechLog model
   */
  interface SpeechLogFieldRefs {
    readonly id: FieldRef<"SpeechLog", 'String'>
    readonly userId: FieldRef<"SpeechLog", 'String'>
    readonly modeType: FieldRef<"SpeechLog", 'String'>
    readonly modeName: FieldRef<"SpeechLog", 'String'>
    readonly userInputText: FieldRef<"SpeechLog", 'String'>
    readonly botOutputText: FieldRef<"SpeechLog", 'String'>
    readonly timestamp: FieldRef<"SpeechLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SpeechLog findUnique
   */
  export type SpeechLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    /**
     * Filter, which SpeechLog to fetch.
     */
    where: SpeechLogWhereUniqueInput
  }

  /**
   * SpeechLog findUniqueOrThrow
   */
  export type SpeechLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    /**
     * Filter, which SpeechLog to fetch.
     */
    where: SpeechLogWhereUniqueInput
  }

  /**
   * SpeechLog findFirst
   */
  export type SpeechLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    /**
     * Filter, which SpeechLog to fetch.
     */
    where?: SpeechLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SpeechLogs to fetch.
     */
    orderBy?: SpeechLogOrderByWithRelationInput | SpeechLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SpeechLogs.
     */
    cursor?: SpeechLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SpeechLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SpeechLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SpeechLogs.
     */
    distinct?: SpeechLogScalarFieldEnum | SpeechLogScalarFieldEnum[]
  }

  /**
   * SpeechLog findFirstOrThrow
   */
  export type SpeechLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    /**
     * Filter, which SpeechLog to fetch.
     */
    where?: SpeechLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SpeechLogs to fetch.
     */
    orderBy?: SpeechLogOrderByWithRelationInput | SpeechLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SpeechLogs.
     */
    cursor?: SpeechLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SpeechLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SpeechLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SpeechLogs.
     */
    distinct?: SpeechLogScalarFieldEnum | SpeechLogScalarFieldEnum[]
  }

  /**
   * SpeechLog findMany
   */
  export type SpeechLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    /**
     * Filter, which SpeechLogs to fetch.
     */
    where?: SpeechLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SpeechLogs to fetch.
     */
    orderBy?: SpeechLogOrderByWithRelationInput | SpeechLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SpeechLogs.
     */
    cursor?: SpeechLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SpeechLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SpeechLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SpeechLogs.
     */
    distinct?: SpeechLogScalarFieldEnum | SpeechLogScalarFieldEnum[]
  }

  /**
   * SpeechLog create
   */
  export type SpeechLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    /**
     * The data needed to create a SpeechLog.
     */
    data: XOR<SpeechLogCreateInput, SpeechLogUncheckedCreateInput>
  }

  /**
   * SpeechLog createMany
   */
  export type SpeechLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SpeechLogs.
     */
    data: SpeechLogCreateManyInput | SpeechLogCreateManyInput[]
  }

  /**
   * SpeechLog createManyAndReturn
   */
  export type SpeechLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * The data used to create many SpeechLogs.
     */
    data: SpeechLogCreateManyInput | SpeechLogCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SpeechLog update
   */
  export type SpeechLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    /**
     * The data needed to update a SpeechLog.
     */
    data: XOR<SpeechLogUpdateInput, SpeechLogUncheckedUpdateInput>
    /**
     * Choose, which SpeechLog to update.
     */
    where: SpeechLogWhereUniqueInput
  }

  /**
   * SpeechLog updateMany
   */
  export type SpeechLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SpeechLogs.
     */
    data: XOR<SpeechLogUpdateManyMutationInput, SpeechLogUncheckedUpdateManyInput>
    /**
     * Filter which SpeechLogs to update
     */
    where?: SpeechLogWhereInput
    /**
     * Limit how many SpeechLogs to update.
     */
    limit?: number
  }

  /**
   * SpeechLog updateManyAndReturn
   */
  export type SpeechLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * The data used to update SpeechLogs.
     */
    data: XOR<SpeechLogUpdateManyMutationInput, SpeechLogUncheckedUpdateManyInput>
    /**
     * Filter which SpeechLogs to update
     */
    where?: SpeechLogWhereInput
    /**
     * Limit how many SpeechLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SpeechLog upsert
   */
  export type SpeechLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    /**
     * The filter to search for the SpeechLog to update in case it exists.
     */
    where: SpeechLogWhereUniqueInput
    /**
     * In case the SpeechLog found by the `where` argument doesn't exist, create a new SpeechLog with this data.
     */
    create: XOR<SpeechLogCreateInput, SpeechLogUncheckedCreateInput>
    /**
     * In case the SpeechLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SpeechLogUpdateInput, SpeechLogUncheckedUpdateInput>
  }

  /**
   * SpeechLog delete
   */
  export type SpeechLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
    /**
     * Filter which SpeechLog to delete.
     */
    where: SpeechLogWhereUniqueInput
  }

  /**
   * SpeechLog deleteMany
   */
  export type SpeechLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SpeechLogs to delete
     */
    where?: SpeechLogWhereInput
    /**
     * Limit how many SpeechLogs to delete.
     */
    limit?: number
  }

  /**
   * SpeechLog without action
   */
  export type SpeechLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SpeechLog
     */
    select?: SpeechLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SpeechLog
     */
    omit?: SpeechLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SpeechLogInclude<ExtArgs> | null
  }


  /**
   * Model ChallengeProgress
   */

  export type AggregateChallengeProgress = {
    _count: ChallengeProgressCountAggregateOutputType | null
    _avg: ChallengeProgressAvgAggregateOutputType | null
    _sum: ChallengeProgressSumAggregateOutputType | null
    _min: ChallengeProgressMinAggregateOutputType | null
    _max: ChallengeProgressMaxAggregateOutputType | null
  }

  export type ChallengeProgressAvgAggregateOutputType = {
    attempts: number | null
  }

  export type ChallengeProgressSumAggregateOutputType = {
    attempts: number | null
  }

  export type ChallengeProgressMinAggregateOutputType = {
    id: string | null
    userId: string | null
    modeName: string | null
    challengeType: string | null
    status: string | null
    attempts: number | null
    completedAt: Date | null
  }

  export type ChallengeProgressMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    modeName: string | null
    challengeType: string | null
    status: string | null
    attempts: number | null
    completedAt: Date | null
  }

  export type ChallengeProgressCountAggregateOutputType = {
    id: number
    userId: number
    modeName: number
    challengeType: number
    status: number
    attempts: number
    completedAt: number
    _all: number
  }


  export type ChallengeProgressAvgAggregateInputType = {
    attempts?: true
  }

  export type ChallengeProgressSumAggregateInputType = {
    attempts?: true
  }

  export type ChallengeProgressMinAggregateInputType = {
    id?: true
    userId?: true
    modeName?: true
    challengeType?: true
    status?: true
    attempts?: true
    completedAt?: true
  }

  export type ChallengeProgressMaxAggregateInputType = {
    id?: true
    userId?: true
    modeName?: true
    challengeType?: true
    status?: true
    attempts?: true
    completedAt?: true
  }

  export type ChallengeProgressCountAggregateInputType = {
    id?: true
    userId?: true
    modeName?: true
    challengeType?: true
    status?: true
    attempts?: true
    completedAt?: true
    _all?: true
  }

  export type ChallengeProgressAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChallengeProgress to aggregate.
     */
    where?: ChallengeProgressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChallengeProgresses to fetch.
     */
    orderBy?: ChallengeProgressOrderByWithRelationInput | ChallengeProgressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ChallengeProgressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChallengeProgresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChallengeProgresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ChallengeProgresses
    **/
    _count?: true | ChallengeProgressCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChallengeProgressAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChallengeProgressSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChallengeProgressMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChallengeProgressMaxAggregateInputType
  }

  export type GetChallengeProgressAggregateType<T extends ChallengeProgressAggregateArgs> = {
        [P in keyof T & keyof AggregateChallengeProgress]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChallengeProgress[P]>
      : GetScalarType<T[P], AggregateChallengeProgress[P]>
  }




  export type ChallengeProgressGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ChallengeProgressWhereInput
    orderBy?: ChallengeProgressOrderByWithAggregationInput | ChallengeProgressOrderByWithAggregationInput[]
    by: ChallengeProgressScalarFieldEnum[] | ChallengeProgressScalarFieldEnum
    having?: ChallengeProgressScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChallengeProgressCountAggregateInputType | true
    _avg?: ChallengeProgressAvgAggregateInputType
    _sum?: ChallengeProgressSumAggregateInputType
    _min?: ChallengeProgressMinAggregateInputType
    _max?: ChallengeProgressMaxAggregateInputType
  }

  export type ChallengeProgressGroupByOutputType = {
    id: string
    userId: string
    modeName: string
    challengeType: string
    status: string
    attempts: number
    completedAt: Date | null
    _count: ChallengeProgressCountAggregateOutputType | null
    _avg: ChallengeProgressAvgAggregateOutputType | null
    _sum: ChallengeProgressSumAggregateOutputType | null
    _min: ChallengeProgressMinAggregateOutputType | null
    _max: ChallengeProgressMaxAggregateOutputType | null
  }

  type GetChallengeProgressGroupByPayload<T extends ChallengeProgressGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChallengeProgressGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChallengeProgressGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChallengeProgressGroupByOutputType[P]>
            : GetScalarType<T[P], ChallengeProgressGroupByOutputType[P]>
        }
      >
    >


  export type ChallengeProgressSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    modeName?: boolean
    challengeType?: boolean
    status?: boolean
    attempts?: boolean
    completedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["challengeProgress"]>

  export type ChallengeProgressSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    modeName?: boolean
    challengeType?: boolean
    status?: boolean
    attempts?: boolean
    completedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["challengeProgress"]>

  export type ChallengeProgressSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    modeName?: boolean
    challengeType?: boolean
    status?: boolean
    attempts?: boolean
    completedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["challengeProgress"]>

  export type ChallengeProgressSelectScalar = {
    id?: boolean
    userId?: boolean
    modeName?: boolean
    challengeType?: boolean
    status?: boolean
    attempts?: boolean
    completedAt?: boolean
  }

  export type ChallengeProgressOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "modeName" | "challengeType" | "status" | "attempts" | "completedAt", ExtArgs["result"]["challengeProgress"]>
  export type ChallengeProgressInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ChallengeProgressIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ChallengeProgressIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ChallengeProgressPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ChallengeProgress"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      modeName: string
      challengeType: string
      status: string
      attempts: number
      completedAt: Date | null
    }, ExtArgs["result"]["challengeProgress"]>
    composites: {}
  }

  type ChallengeProgressGetPayload<S extends boolean | null | undefined | ChallengeProgressDefaultArgs> = $Result.GetResult<Prisma.$ChallengeProgressPayload, S>

  type ChallengeProgressCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ChallengeProgressFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChallengeProgressCountAggregateInputType | true
    }

  export interface ChallengeProgressDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ChallengeProgress'], meta: { name: 'ChallengeProgress' } }
    /**
     * Find zero or one ChallengeProgress that matches the filter.
     * @param {ChallengeProgressFindUniqueArgs} args - Arguments to find a ChallengeProgress
     * @example
     * // Get one ChallengeProgress
     * const challengeProgress = await prisma.challengeProgress.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ChallengeProgressFindUniqueArgs>(args: SelectSubset<T, ChallengeProgressFindUniqueArgs<ExtArgs>>): Prisma__ChallengeProgressClient<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ChallengeProgress that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ChallengeProgressFindUniqueOrThrowArgs} args - Arguments to find a ChallengeProgress
     * @example
     * // Get one ChallengeProgress
     * const challengeProgress = await prisma.challengeProgress.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ChallengeProgressFindUniqueOrThrowArgs>(args: SelectSubset<T, ChallengeProgressFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ChallengeProgressClient<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChallengeProgress that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChallengeProgressFindFirstArgs} args - Arguments to find a ChallengeProgress
     * @example
     * // Get one ChallengeProgress
     * const challengeProgress = await prisma.challengeProgress.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ChallengeProgressFindFirstArgs>(args?: SelectSubset<T, ChallengeProgressFindFirstArgs<ExtArgs>>): Prisma__ChallengeProgressClient<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ChallengeProgress that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChallengeProgressFindFirstOrThrowArgs} args - Arguments to find a ChallengeProgress
     * @example
     * // Get one ChallengeProgress
     * const challengeProgress = await prisma.challengeProgress.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ChallengeProgressFindFirstOrThrowArgs>(args?: SelectSubset<T, ChallengeProgressFindFirstOrThrowArgs<ExtArgs>>): Prisma__ChallengeProgressClient<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ChallengeProgresses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChallengeProgressFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ChallengeProgresses
     * const challengeProgresses = await prisma.challengeProgress.findMany()
     * 
     * // Get first 10 ChallengeProgresses
     * const challengeProgresses = await prisma.challengeProgress.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const challengeProgressWithIdOnly = await prisma.challengeProgress.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ChallengeProgressFindManyArgs>(args?: SelectSubset<T, ChallengeProgressFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ChallengeProgress.
     * @param {ChallengeProgressCreateArgs} args - Arguments to create a ChallengeProgress.
     * @example
     * // Create one ChallengeProgress
     * const ChallengeProgress = await prisma.challengeProgress.create({
     *   data: {
     *     // ... data to create a ChallengeProgress
     *   }
     * })
     * 
     */
    create<T extends ChallengeProgressCreateArgs>(args: SelectSubset<T, ChallengeProgressCreateArgs<ExtArgs>>): Prisma__ChallengeProgressClient<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ChallengeProgresses.
     * @param {ChallengeProgressCreateManyArgs} args - Arguments to create many ChallengeProgresses.
     * @example
     * // Create many ChallengeProgresses
     * const challengeProgress = await prisma.challengeProgress.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ChallengeProgressCreateManyArgs>(args?: SelectSubset<T, ChallengeProgressCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ChallengeProgresses and returns the data saved in the database.
     * @param {ChallengeProgressCreateManyAndReturnArgs} args - Arguments to create many ChallengeProgresses.
     * @example
     * // Create many ChallengeProgresses
     * const challengeProgress = await prisma.challengeProgress.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ChallengeProgresses and only return the `id`
     * const challengeProgressWithIdOnly = await prisma.challengeProgress.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ChallengeProgressCreateManyAndReturnArgs>(args?: SelectSubset<T, ChallengeProgressCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ChallengeProgress.
     * @param {ChallengeProgressDeleteArgs} args - Arguments to delete one ChallengeProgress.
     * @example
     * // Delete one ChallengeProgress
     * const ChallengeProgress = await prisma.challengeProgress.delete({
     *   where: {
     *     // ... filter to delete one ChallengeProgress
     *   }
     * })
     * 
     */
    delete<T extends ChallengeProgressDeleteArgs>(args: SelectSubset<T, ChallengeProgressDeleteArgs<ExtArgs>>): Prisma__ChallengeProgressClient<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ChallengeProgress.
     * @param {ChallengeProgressUpdateArgs} args - Arguments to update one ChallengeProgress.
     * @example
     * // Update one ChallengeProgress
     * const challengeProgress = await prisma.challengeProgress.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ChallengeProgressUpdateArgs>(args: SelectSubset<T, ChallengeProgressUpdateArgs<ExtArgs>>): Prisma__ChallengeProgressClient<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ChallengeProgresses.
     * @param {ChallengeProgressDeleteManyArgs} args - Arguments to filter ChallengeProgresses to delete.
     * @example
     * // Delete a few ChallengeProgresses
     * const { count } = await prisma.challengeProgress.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ChallengeProgressDeleteManyArgs>(args?: SelectSubset<T, ChallengeProgressDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChallengeProgresses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChallengeProgressUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ChallengeProgresses
     * const challengeProgress = await prisma.challengeProgress.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ChallengeProgressUpdateManyArgs>(args: SelectSubset<T, ChallengeProgressUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ChallengeProgresses and returns the data updated in the database.
     * @param {ChallengeProgressUpdateManyAndReturnArgs} args - Arguments to update many ChallengeProgresses.
     * @example
     * // Update many ChallengeProgresses
     * const challengeProgress = await prisma.challengeProgress.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ChallengeProgresses and only return the `id`
     * const challengeProgressWithIdOnly = await prisma.challengeProgress.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ChallengeProgressUpdateManyAndReturnArgs>(args: SelectSubset<T, ChallengeProgressUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ChallengeProgress.
     * @param {ChallengeProgressUpsertArgs} args - Arguments to update or create a ChallengeProgress.
     * @example
     * // Update or create a ChallengeProgress
     * const challengeProgress = await prisma.challengeProgress.upsert({
     *   create: {
     *     // ... data to create a ChallengeProgress
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ChallengeProgress we want to update
     *   }
     * })
     */
    upsert<T extends ChallengeProgressUpsertArgs>(args: SelectSubset<T, ChallengeProgressUpsertArgs<ExtArgs>>): Prisma__ChallengeProgressClient<$Result.GetResult<Prisma.$ChallengeProgressPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ChallengeProgresses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChallengeProgressCountArgs} args - Arguments to filter ChallengeProgresses to count.
     * @example
     * // Count the number of ChallengeProgresses
     * const count = await prisma.challengeProgress.count({
     *   where: {
     *     // ... the filter for the ChallengeProgresses we want to count
     *   }
     * })
    **/
    count<T extends ChallengeProgressCountArgs>(
      args?: Subset<T, ChallengeProgressCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChallengeProgressCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ChallengeProgress.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChallengeProgressAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChallengeProgressAggregateArgs>(args: Subset<T, ChallengeProgressAggregateArgs>): Prisma.PrismaPromise<GetChallengeProgressAggregateType<T>>

    /**
     * Group by ChallengeProgress.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChallengeProgressGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ChallengeProgressGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ChallengeProgressGroupByArgs['orderBy'] }
        : { orderBy?: ChallengeProgressGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ChallengeProgressGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChallengeProgressGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ChallengeProgress model
   */
  readonly fields: ChallengeProgressFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ChallengeProgress.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ChallengeProgressClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ChallengeProgress model
   */
  interface ChallengeProgressFieldRefs {
    readonly id: FieldRef<"ChallengeProgress", 'String'>
    readonly userId: FieldRef<"ChallengeProgress", 'String'>
    readonly modeName: FieldRef<"ChallengeProgress", 'String'>
    readonly challengeType: FieldRef<"ChallengeProgress", 'String'>
    readonly status: FieldRef<"ChallengeProgress", 'String'>
    readonly attempts: FieldRef<"ChallengeProgress", 'Int'>
    readonly completedAt: FieldRef<"ChallengeProgress", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ChallengeProgress findUnique
   */
  export type ChallengeProgressFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    /**
     * Filter, which ChallengeProgress to fetch.
     */
    where: ChallengeProgressWhereUniqueInput
  }

  /**
   * ChallengeProgress findUniqueOrThrow
   */
  export type ChallengeProgressFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    /**
     * Filter, which ChallengeProgress to fetch.
     */
    where: ChallengeProgressWhereUniqueInput
  }

  /**
   * ChallengeProgress findFirst
   */
  export type ChallengeProgressFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    /**
     * Filter, which ChallengeProgress to fetch.
     */
    where?: ChallengeProgressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChallengeProgresses to fetch.
     */
    orderBy?: ChallengeProgressOrderByWithRelationInput | ChallengeProgressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChallengeProgresses.
     */
    cursor?: ChallengeProgressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChallengeProgresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChallengeProgresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChallengeProgresses.
     */
    distinct?: ChallengeProgressScalarFieldEnum | ChallengeProgressScalarFieldEnum[]
  }

  /**
   * ChallengeProgress findFirstOrThrow
   */
  export type ChallengeProgressFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    /**
     * Filter, which ChallengeProgress to fetch.
     */
    where?: ChallengeProgressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChallengeProgresses to fetch.
     */
    orderBy?: ChallengeProgressOrderByWithRelationInput | ChallengeProgressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ChallengeProgresses.
     */
    cursor?: ChallengeProgressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChallengeProgresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChallengeProgresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChallengeProgresses.
     */
    distinct?: ChallengeProgressScalarFieldEnum | ChallengeProgressScalarFieldEnum[]
  }

  /**
   * ChallengeProgress findMany
   */
  export type ChallengeProgressFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    /**
     * Filter, which ChallengeProgresses to fetch.
     */
    where?: ChallengeProgressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ChallengeProgresses to fetch.
     */
    orderBy?: ChallengeProgressOrderByWithRelationInput | ChallengeProgressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ChallengeProgresses.
     */
    cursor?: ChallengeProgressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ChallengeProgresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ChallengeProgresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ChallengeProgresses.
     */
    distinct?: ChallengeProgressScalarFieldEnum | ChallengeProgressScalarFieldEnum[]
  }

  /**
   * ChallengeProgress create
   */
  export type ChallengeProgressCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    /**
     * The data needed to create a ChallengeProgress.
     */
    data: XOR<ChallengeProgressCreateInput, ChallengeProgressUncheckedCreateInput>
  }

  /**
   * ChallengeProgress createMany
   */
  export type ChallengeProgressCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ChallengeProgresses.
     */
    data: ChallengeProgressCreateManyInput | ChallengeProgressCreateManyInput[]
  }

  /**
   * ChallengeProgress createManyAndReturn
   */
  export type ChallengeProgressCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * The data used to create many ChallengeProgresses.
     */
    data: ChallengeProgressCreateManyInput | ChallengeProgressCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChallengeProgress update
   */
  export type ChallengeProgressUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    /**
     * The data needed to update a ChallengeProgress.
     */
    data: XOR<ChallengeProgressUpdateInput, ChallengeProgressUncheckedUpdateInput>
    /**
     * Choose, which ChallengeProgress to update.
     */
    where: ChallengeProgressWhereUniqueInput
  }

  /**
   * ChallengeProgress updateMany
   */
  export type ChallengeProgressUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ChallengeProgresses.
     */
    data: XOR<ChallengeProgressUpdateManyMutationInput, ChallengeProgressUncheckedUpdateManyInput>
    /**
     * Filter which ChallengeProgresses to update
     */
    where?: ChallengeProgressWhereInput
    /**
     * Limit how many ChallengeProgresses to update.
     */
    limit?: number
  }

  /**
   * ChallengeProgress updateManyAndReturn
   */
  export type ChallengeProgressUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * The data used to update ChallengeProgresses.
     */
    data: XOR<ChallengeProgressUpdateManyMutationInput, ChallengeProgressUncheckedUpdateManyInput>
    /**
     * Filter which ChallengeProgresses to update
     */
    where?: ChallengeProgressWhereInput
    /**
     * Limit how many ChallengeProgresses to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ChallengeProgress upsert
   */
  export type ChallengeProgressUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    /**
     * The filter to search for the ChallengeProgress to update in case it exists.
     */
    where: ChallengeProgressWhereUniqueInput
    /**
     * In case the ChallengeProgress found by the `where` argument doesn't exist, create a new ChallengeProgress with this data.
     */
    create: XOR<ChallengeProgressCreateInput, ChallengeProgressUncheckedCreateInput>
    /**
     * In case the ChallengeProgress was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ChallengeProgressUpdateInput, ChallengeProgressUncheckedUpdateInput>
  }

  /**
   * ChallengeProgress delete
   */
  export type ChallengeProgressDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
    /**
     * Filter which ChallengeProgress to delete.
     */
    where: ChallengeProgressWhereUniqueInput
  }

  /**
   * ChallengeProgress deleteMany
   */
  export type ChallengeProgressDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ChallengeProgresses to delete
     */
    where?: ChallengeProgressWhereInput
    /**
     * Limit how many ChallengeProgresses to delete.
     */
    limit?: number
  }

  /**
   * ChallengeProgress without action
   */
  export type ChallengeProgressDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChallengeProgress
     */
    select?: ChallengeProgressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ChallengeProgress
     */
    omit?: ChallengeProgressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ChallengeProgressInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    guidePersona: 'guidePersona',
    createdAt: 'createdAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SpeechLogScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    modeType: 'modeType',
    modeName: 'modeName',
    userInputText: 'userInputText',
    botOutputText: 'botOutputText',
    timestamp: 'timestamp'
  };

  export type SpeechLogScalarFieldEnum = (typeof SpeechLogScalarFieldEnum)[keyof typeof SpeechLogScalarFieldEnum]


  export const ChallengeProgressScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    modeName: 'modeName',
    challengeType: 'challengeType',
    status: 'status',
    attempts: 'attempts',
    completedAt: 'completedAt'
  };

  export type ChallengeProgressScalarFieldEnum = (typeof ChallengeProgressScalarFieldEnum)[keyof typeof ChallengeProgressScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    guidePersona?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    logs?: SpeechLogListRelationFilter
    challenges?: ChallengeProgressListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    guidePersona?: SortOrder
    createdAt?: SortOrder
    logs?: SpeechLogOrderByRelationAggregateInput
    challenges?: ChallengeProgressOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    guidePersona?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    logs?: SpeechLogListRelationFilter
    challenges?: ChallengeProgressListRelationFilter
  }, "id">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    guidePersona?: SortOrder
    createdAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    guidePersona?: StringWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type SpeechLogWhereInput = {
    AND?: SpeechLogWhereInput | SpeechLogWhereInput[]
    OR?: SpeechLogWhereInput[]
    NOT?: SpeechLogWhereInput | SpeechLogWhereInput[]
    id?: StringFilter<"SpeechLog"> | string
    userId?: StringFilter<"SpeechLog"> | string
    modeType?: StringFilter<"SpeechLog"> | string
    modeName?: StringFilter<"SpeechLog"> | string
    userInputText?: StringNullableFilter<"SpeechLog"> | string | null
    botOutputText?: StringNullableFilter<"SpeechLog"> | string | null
    timestamp?: DateTimeFilter<"SpeechLog"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type SpeechLogOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    modeType?: SortOrder
    modeName?: SortOrder
    userInputText?: SortOrderInput | SortOrder
    botOutputText?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type SpeechLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SpeechLogWhereInput | SpeechLogWhereInput[]
    OR?: SpeechLogWhereInput[]
    NOT?: SpeechLogWhereInput | SpeechLogWhereInput[]
    userId?: StringFilter<"SpeechLog"> | string
    modeType?: StringFilter<"SpeechLog"> | string
    modeName?: StringFilter<"SpeechLog"> | string
    userInputText?: StringNullableFilter<"SpeechLog"> | string | null
    botOutputText?: StringNullableFilter<"SpeechLog"> | string | null
    timestamp?: DateTimeFilter<"SpeechLog"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type SpeechLogOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    modeType?: SortOrder
    modeName?: SortOrder
    userInputText?: SortOrderInput | SortOrder
    botOutputText?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    _count?: SpeechLogCountOrderByAggregateInput
    _max?: SpeechLogMaxOrderByAggregateInput
    _min?: SpeechLogMinOrderByAggregateInput
  }

  export type SpeechLogScalarWhereWithAggregatesInput = {
    AND?: SpeechLogScalarWhereWithAggregatesInput | SpeechLogScalarWhereWithAggregatesInput[]
    OR?: SpeechLogScalarWhereWithAggregatesInput[]
    NOT?: SpeechLogScalarWhereWithAggregatesInput | SpeechLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SpeechLog"> | string
    userId?: StringWithAggregatesFilter<"SpeechLog"> | string
    modeType?: StringWithAggregatesFilter<"SpeechLog"> | string
    modeName?: StringWithAggregatesFilter<"SpeechLog"> | string
    userInputText?: StringNullableWithAggregatesFilter<"SpeechLog"> | string | null
    botOutputText?: StringNullableWithAggregatesFilter<"SpeechLog"> | string | null
    timestamp?: DateTimeWithAggregatesFilter<"SpeechLog"> | Date | string
  }

  export type ChallengeProgressWhereInput = {
    AND?: ChallengeProgressWhereInput | ChallengeProgressWhereInput[]
    OR?: ChallengeProgressWhereInput[]
    NOT?: ChallengeProgressWhereInput | ChallengeProgressWhereInput[]
    id?: StringFilter<"ChallengeProgress"> | string
    userId?: StringFilter<"ChallengeProgress"> | string
    modeName?: StringFilter<"ChallengeProgress"> | string
    challengeType?: StringFilter<"ChallengeProgress"> | string
    status?: StringFilter<"ChallengeProgress"> | string
    attempts?: IntFilter<"ChallengeProgress"> | number
    completedAt?: DateTimeNullableFilter<"ChallengeProgress"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ChallengeProgressOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    modeName?: SortOrder
    challengeType?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    completedAt?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type ChallengeProgressWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ChallengeProgressWhereInput | ChallengeProgressWhereInput[]
    OR?: ChallengeProgressWhereInput[]
    NOT?: ChallengeProgressWhereInput | ChallengeProgressWhereInput[]
    userId?: StringFilter<"ChallengeProgress"> | string
    modeName?: StringFilter<"ChallengeProgress"> | string
    challengeType?: StringFilter<"ChallengeProgress"> | string
    status?: StringFilter<"ChallengeProgress"> | string
    attempts?: IntFilter<"ChallengeProgress"> | number
    completedAt?: DateTimeNullableFilter<"ChallengeProgress"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type ChallengeProgressOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    modeName?: SortOrder
    challengeType?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    completedAt?: SortOrderInput | SortOrder
    _count?: ChallengeProgressCountOrderByAggregateInput
    _avg?: ChallengeProgressAvgOrderByAggregateInput
    _max?: ChallengeProgressMaxOrderByAggregateInput
    _min?: ChallengeProgressMinOrderByAggregateInput
    _sum?: ChallengeProgressSumOrderByAggregateInput
  }

  export type ChallengeProgressScalarWhereWithAggregatesInput = {
    AND?: ChallengeProgressScalarWhereWithAggregatesInput | ChallengeProgressScalarWhereWithAggregatesInput[]
    OR?: ChallengeProgressScalarWhereWithAggregatesInput[]
    NOT?: ChallengeProgressScalarWhereWithAggregatesInput | ChallengeProgressScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ChallengeProgress"> | string
    userId?: StringWithAggregatesFilter<"ChallengeProgress"> | string
    modeName?: StringWithAggregatesFilter<"ChallengeProgress"> | string
    challengeType?: StringWithAggregatesFilter<"ChallengeProgress"> | string
    status?: StringWithAggregatesFilter<"ChallengeProgress"> | string
    attempts?: IntWithAggregatesFilter<"ChallengeProgress"> | number
    completedAt?: DateTimeNullableWithAggregatesFilter<"ChallengeProgress"> | Date | string | null
  }

  export type UserCreateInput = {
    id?: string
    name: string
    guidePersona: string
    createdAt?: Date | string
    logs?: SpeechLogCreateNestedManyWithoutUserInput
    challenges?: ChallengeProgressCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name: string
    guidePersona: string
    createdAt?: Date | string
    logs?: SpeechLogUncheckedCreateNestedManyWithoutUserInput
    challenges?: ChallengeProgressUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    guidePersona?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: SpeechLogUpdateManyWithoutUserNestedInput
    challenges?: ChallengeProgressUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    guidePersona?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: SpeechLogUncheckedUpdateManyWithoutUserNestedInput
    challenges?: ChallengeProgressUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name: string
    guidePersona: string
    createdAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    guidePersona?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    guidePersona?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SpeechLogCreateInput = {
    id?: string
    modeType: string
    modeName: string
    userInputText?: string | null
    botOutputText?: string | null
    timestamp?: Date | string
    user: UserCreateNestedOneWithoutLogsInput
  }

  export type SpeechLogUncheckedCreateInput = {
    id?: string
    userId: string
    modeType: string
    modeName: string
    userInputText?: string | null
    botOutputText?: string | null
    timestamp?: Date | string
  }

  export type SpeechLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeType?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    userInputText?: NullableStringFieldUpdateOperationsInput | string | null
    botOutputText?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutLogsNestedInput
  }

  export type SpeechLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    modeType?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    userInputText?: NullableStringFieldUpdateOperationsInput | string | null
    botOutputText?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SpeechLogCreateManyInput = {
    id?: string
    userId: string
    modeType: string
    modeName: string
    userInputText?: string | null
    botOutputText?: string | null
    timestamp?: Date | string
  }

  export type SpeechLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeType?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    userInputText?: NullableStringFieldUpdateOperationsInput | string | null
    botOutputText?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SpeechLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    modeType?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    userInputText?: NullableStringFieldUpdateOperationsInput | string | null
    botOutputText?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChallengeProgressCreateInput = {
    id?: string
    modeName: string
    challengeType: string
    status: string
    attempts?: number
    completedAt?: Date | string | null
    user: UserCreateNestedOneWithoutChallengesInput
  }

  export type ChallengeProgressUncheckedCreateInput = {
    id?: string
    userId: string
    modeName: string
    challengeType: string
    status: string
    attempts?: number
    completedAt?: Date | string | null
  }

  export type ChallengeProgressUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    challengeType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutChallengesNestedInput
  }

  export type ChallengeProgressUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    challengeType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ChallengeProgressCreateManyInput = {
    id?: string
    userId: string
    modeName: string
    challengeType: string
    status: string
    attempts?: number
    completedAt?: Date | string | null
  }

  export type ChallengeProgressUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    challengeType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ChallengeProgressUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    challengeType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SpeechLogListRelationFilter = {
    every?: SpeechLogWhereInput
    some?: SpeechLogWhereInput
    none?: SpeechLogWhereInput
  }

  export type ChallengeProgressListRelationFilter = {
    every?: ChallengeProgressWhereInput
    some?: ChallengeProgressWhereInput
    none?: ChallengeProgressWhereInput
  }

  export type SpeechLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ChallengeProgressOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    guidePersona?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    guidePersona?: SortOrder
    createdAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    guidePersona?: SortOrder
    createdAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SpeechLogCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    modeType?: SortOrder
    modeName?: SortOrder
    userInputText?: SortOrder
    botOutputText?: SortOrder
    timestamp?: SortOrder
  }

  export type SpeechLogMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    modeType?: SortOrder
    modeName?: SortOrder
    userInputText?: SortOrder
    botOutputText?: SortOrder
    timestamp?: SortOrder
  }

  export type SpeechLogMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    modeType?: SortOrder
    modeName?: SortOrder
    userInputText?: SortOrder
    botOutputText?: SortOrder
    timestamp?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type ChallengeProgressCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    modeName?: SortOrder
    challengeType?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    completedAt?: SortOrder
  }

  export type ChallengeProgressAvgOrderByAggregateInput = {
    attempts?: SortOrder
  }

  export type ChallengeProgressMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    modeName?: SortOrder
    challengeType?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    completedAt?: SortOrder
  }

  export type ChallengeProgressMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    modeName?: SortOrder
    challengeType?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    completedAt?: SortOrder
  }

  export type ChallengeProgressSumOrderByAggregateInput = {
    attempts?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type SpeechLogCreateNestedManyWithoutUserInput = {
    create?: XOR<SpeechLogCreateWithoutUserInput, SpeechLogUncheckedCreateWithoutUserInput> | SpeechLogCreateWithoutUserInput[] | SpeechLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SpeechLogCreateOrConnectWithoutUserInput | SpeechLogCreateOrConnectWithoutUserInput[]
    createMany?: SpeechLogCreateManyUserInputEnvelope
    connect?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
  }

  export type ChallengeProgressCreateNestedManyWithoutUserInput = {
    create?: XOR<ChallengeProgressCreateWithoutUserInput, ChallengeProgressUncheckedCreateWithoutUserInput> | ChallengeProgressCreateWithoutUserInput[] | ChallengeProgressUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChallengeProgressCreateOrConnectWithoutUserInput | ChallengeProgressCreateOrConnectWithoutUserInput[]
    createMany?: ChallengeProgressCreateManyUserInputEnvelope
    connect?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
  }

  export type SpeechLogUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SpeechLogCreateWithoutUserInput, SpeechLogUncheckedCreateWithoutUserInput> | SpeechLogCreateWithoutUserInput[] | SpeechLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SpeechLogCreateOrConnectWithoutUserInput | SpeechLogCreateOrConnectWithoutUserInput[]
    createMany?: SpeechLogCreateManyUserInputEnvelope
    connect?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
  }

  export type ChallengeProgressUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ChallengeProgressCreateWithoutUserInput, ChallengeProgressUncheckedCreateWithoutUserInput> | ChallengeProgressCreateWithoutUserInput[] | ChallengeProgressUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChallengeProgressCreateOrConnectWithoutUserInput | ChallengeProgressCreateOrConnectWithoutUserInput[]
    createMany?: ChallengeProgressCreateManyUserInputEnvelope
    connect?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SpeechLogUpdateManyWithoutUserNestedInput = {
    create?: XOR<SpeechLogCreateWithoutUserInput, SpeechLogUncheckedCreateWithoutUserInput> | SpeechLogCreateWithoutUserInput[] | SpeechLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SpeechLogCreateOrConnectWithoutUserInput | SpeechLogCreateOrConnectWithoutUserInput[]
    upsert?: SpeechLogUpsertWithWhereUniqueWithoutUserInput | SpeechLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SpeechLogCreateManyUserInputEnvelope
    set?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
    disconnect?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
    delete?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
    connect?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
    update?: SpeechLogUpdateWithWhereUniqueWithoutUserInput | SpeechLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SpeechLogUpdateManyWithWhereWithoutUserInput | SpeechLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SpeechLogScalarWhereInput | SpeechLogScalarWhereInput[]
  }

  export type ChallengeProgressUpdateManyWithoutUserNestedInput = {
    create?: XOR<ChallengeProgressCreateWithoutUserInput, ChallengeProgressUncheckedCreateWithoutUserInput> | ChallengeProgressCreateWithoutUserInput[] | ChallengeProgressUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChallengeProgressCreateOrConnectWithoutUserInput | ChallengeProgressCreateOrConnectWithoutUserInput[]
    upsert?: ChallengeProgressUpsertWithWhereUniqueWithoutUserInput | ChallengeProgressUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ChallengeProgressCreateManyUserInputEnvelope
    set?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
    disconnect?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
    delete?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
    connect?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
    update?: ChallengeProgressUpdateWithWhereUniqueWithoutUserInput | ChallengeProgressUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ChallengeProgressUpdateManyWithWhereWithoutUserInput | ChallengeProgressUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ChallengeProgressScalarWhereInput | ChallengeProgressScalarWhereInput[]
  }

  export type SpeechLogUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SpeechLogCreateWithoutUserInput, SpeechLogUncheckedCreateWithoutUserInput> | SpeechLogCreateWithoutUserInput[] | SpeechLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SpeechLogCreateOrConnectWithoutUserInput | SpeechLogCreateOrConnectWithoutUserInput[]
    upsert?: SpeechLogUpsertWithWhereUniqueWithoutUserInput | SpeechLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SpeechLogCreateManyUserInputEnvelope
    set?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
    disconnect?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
    delete?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
    connect?: SpeechLogWhereUniqueInput | SpeechLogWhereUniqueInput[]
    update?: SpeechLogUpdateWithWhereUniqueWithoutUserInput | SpeechLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SpeechLogUpdateManyWithWhereWithoutUserInput | SpeechLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SpeechLogScalarWhereInput | SpeechLogScalarWhereInput[]
  }

  export type ChallengeProgressUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ChallengeProgressCreateWithoutUserInput, ChallengeProgressUncheckedCreateWithoutUserInput> | ChallengeProgressCreateWithoutUserInput[] | ChallengeProgressUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ChallengeProgressCreateOrConnectWithoutUserInput | ChallengeProgressCreateOrConnectWithoutUserInput[]
    upsert?: ChallengeProgressUpsertWithWhereUniqueWithoutUserInput | ChallengeProgressUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ChallengeProgressCreateManyUserInputEnvelope
    set?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
    disconnect?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
    delete?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
    connect?: ChallengeProgressWhereUniqueInput | ChallengeProgressWhereUniqueInput[]
    update?: ChallengeProgressUpdateWithWhereUniqueWithoutUserInput | ChallengeProgressUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ChallengeProgressUpdateManyWithWhereWithoutUserInput | ChallengeProgressUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ChallengeProgressScalarWhereInput | ChallengeProgressScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutLogsInput = {
    create?: XOR<UserCreateWithoutLogsInput, UserUncheckedCreateWithoutLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutLogsInput
    connect?: UserWhereUniqueInput
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type UserUpdateOneRequiredWithoutLogsNestedInput = {
    create?: XOR<UserCreateWithoutLogsInput, UserUncheckedCreateWithoutLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutLogsInput
    upsert?: UserUpsertWithoutLogsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutLogsInput, UserUpdateWithoutLogsInput>, UserUncheckedUpdateWithoutLogsInput>
  }

  export type UserCreateNestedOneWithoutChallengesInput = {
    create?: XOR<UserCreateWithoutChallengesInput, UserUncheckedCreateWithoutChallengesInput>
    connectOrCreate?: UserCreateOrConnectWithoutChallengesInput
    connect?: UserWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutChallengesNestedInput = {
    create?: XOR<UserCreateWithoutChallengesInput, UserUncheckedCreateWithoutChallengesInput>
    connectOrCreate?: UserCreateOrConnectWithoutChallengesInput
    upsert?: UserUpsertWithoutChallengesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutChallengesInput, UserUpdateWithoutChallengesInput>, UserUncheckedUpdateWithoutChallengesInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type SpeechLogCreateWithoutUserInput = {
    id?: string
    modeType: string
    modeName: string
    userInputText?: string | null
    botOutputText?: string | null
    timestamp?: Date | string
  }

  export type SpeechLogUncheckedCreateWithoutUserInput = {
    id?: string
    modeType: string
    modeName: string
    userInputText?: string | null
    botOutputText?: string | null
    timestamp?: Date | string
  }

  export type SpeechLogCreateOrConnectWithoutUserInput = {
    where: SpeechLogWhereUniqueInput
    create: XOR<SpeechLogCreateWithoutUserInput, SpeechLogUncheckedCreateWithoutUserInput>
  }

  export type SpeechLogCreateManyUserInputEnvelope = {
    data: SpeechLogCreateManyUserInput | SpeechLogCreateManyUserInput[]
  }

  export type ChallengeProgressCreateWithoutUserInput = {
    id?: string
    modeName: string
    challengeType: string
    status: string
    attempts?: number
    completedAt?: Date | string | null
  }

  export type ChallengeProgressUncheckedCreateWithoutUserInput = {
    id?: string
    modeName: string
    challengeType: string
    status: string
    attempts?: number
    completedAt?: Date | string | null
  }

  export type ChallengeProgressCreateOrConnectWithoutUserInput = {
    where: ChallengeProgressWhereUniqueInput
    create: XOR<ChallengeProgressCreateWithoutUserInput, ChallengeProgressUncheckedCreateWithoutUserInput>
  }

  export type ChallengeProgressCreateManyUserInputEnvelope = {
    data: ChallengeProgressCreateManyUserInput | ChallengeProgressCreateManyUserInput[]
  }

  export type SpeechLogUpsertWithWhereUniqueWithoutUserInput = {
    where: SpeechLogWhereUniqueInput
    update: XOR<SpeechLogUpdateWithoutUserInput, SpeechLogUncheckedUpdateWithoutUserInput>
    create: XOR<SpeechLogCreateWithoutUserInput, SpeechLogUncheckedCreateWithoutUserInput>
  }

  export type SpeechLogUpdateWithWhereUniqueWithoutUserInput = {
    where: SpeechLogWhereUniqueInput
    data: XOR<SpeechLogUpdateWithoutUserInput, SpeechLogUncheckedUpdateWithoutUserInput>
  }

  export type SpeechLogUpdateManyWithWhereWithoutUserInput = {
    where: SpeechLogScalarWhereInput
    data: XOR<SpeechLogUpdateManyMutationInput, SpeechLogUncheckedUpdateManyWithoutUserInput>
  }

  export type SpeechLogScalarWhereInput = {
    AND?: SpeechLogScalarWhereInput | SpeechLogScalarWhereInput[]
    OR?: SpeechLogScalarWhereInput[]
    NOT?: SpeechLogScalarWhereInput | SpeechLogScalarWhereInput[]
    id?: StringFilter<"SpeechLog"> | string
    userId?: StringFilter<"SpeechLog"> | string
    modeType?: StringFilter<"SpeechLog"> | string
    modeName?: StringFilter<"SpeechLog"> | string
    userInputText?: StringNullableFilter<"SpeechLog"> | string | null
    botOutputText?: StringNullableFilter<"SpeechLog"> | string | null
    timestamp?: DateTimeFilter<"SpeechLog"> | Date | string
  }

  export type ChallengeProgressUpsertWithWhereUniqueWithoutUserInput = {
    where: ChallengeProgressWhereUniqueInput
    update: XOR<ChallengeProgressUpdateWithoutUserInput, ChallengeProgressUncheckedUpdateWithoutUserInput>
    create: XOR<ChallengeProgressCreateWithoutUserInput, ChallengeProgressUncheckedCreateWithoutUserInput>
  }

  export type ChallengeProgressUpdateWithWhereUniqueWithoutUserInput = {
    where: ChallengeProgressWhereUniqueInput
    data: XOR<ChallengeProgressUpdateWithoutUserInput, ChallengeProgressUncheckedUpdateWithoutUserInput>
  }

  export type ChallengeProgressUpdateManyWithWhereWithoutUserInput = {
    where: ChallengeProgressScalarWhereInput
    data: XOR<ChallengeProgressUpdateManyMutationInput, ChallengeProgressUncheckedUpdateManyWithoutUserInput>
  }

  export type ChallengeProgressScalarWhereInput = {
    AND?: ChallengeProgressScalarWhereInput | ChallengeProgressScalarWhereInput[]
    OR?: ChallengeProgressScalarWhereInput[]
    NOT?: ChallengeProgressScalarWhereInput | ChallengeProgressScalarWhereInput[]
    id?: StringFilter<"ChallengeProgress"> | string
    userId?: StringFilter<"ChallengeProgress"> | string
    modeName?: StringFilter<"ChallengeProgress"> | string
    challengeType?: StringFilter<"ChallengeProgress"> | string
    status?: StringFilter<"ChallengeProgress"> | string
    attempts?: IntFilter<"ChallengeProgress"> | number
    completedAt?: DateTimeNullableFilter<"ChallengeProgress"> | Date | string | null
  }

  export type UserCreateWithoutLogsInput = {
    id?: string
    name: string
    guidePersona: string
    createdAt?: Date | string
    challenges?: ChallengeProgressCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutLogsInput = {
    id?: string
    name: string
    guidePersona: string
    createdAt?: Date | string
    challenges?: ChallengeProgressUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutLogsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutLogsInput, UserUncheckedCreateWithoutLogsInput>
  }

  export type UserUpsertWithoutLogsInput = {
    update: XOR<UserUpdateWithoutLogsInput, UserUncheckedUpdateWithoutLogsInput>
    create: XOR<UserCreateWithoutLogsInput, UserUncheckedCreateWithoutLogsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutLogsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutLogsInput, UserUncheckedUpdateWithoutLogsInput>
  }

  export type UserUpdateWithoutLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    guidePersona?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    challenges?: ChallengeProgressUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    guidePersona?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    challenges?: ChallengeProgressUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutChallengesInput = {
    id?: string
    name: string
    guidePersona: string
    createdAt?: Date | string
    logs?: SpeechLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutChallengesInput = {
    id?: string
    name: string
    guidePersona: string
    createdAt?: Date | string
    logs?: SpeechLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutChallengesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutChallengesInput, UserUncheckedCreateWithoutChallengesInput>
  }

  export type UserUpsertWithoutChallengesInput = {
    update: XOR<UserUpdateWithoutChallengesInput, UserUncheckedUpdateWithoutChallengesInput>
    create: XOR<UserCreateWithoutChallengesInput, UserUncheckedCreateWithoutChallengesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutChallengesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutChallengesInput, UserUncheckedUpdateWithoutChallengesInput>
  }

  export type UserUpdateWithoutChallengesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    guidePersona?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: SpeechLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutChallengesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    guidePersona?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: SpeechLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type SpeechLogCreateManyUserInput = {
    id?: string
    modeType: string
    modeName: string
    userInputText?: string | null
    botOutputText?: string | null
    timestamp?: Date | string
  }

  export type ChallengeProgressCreateManyUserInput = {
    id?: string
    modeName: string
    challengeType: string
    status: string
    attempts?: number
    completedAt?: Date | string | null
  }

  export type SpeechLogUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeType?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    userInputText?: NullableStringFieldUpdateOperationsInput | string | null
    botOutputText?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SpeechLogUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeType?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    userInputText?: NullableStringFieldUpdateOperationsInput | string | null
    botOutputText?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SpeechLogUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeType?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    userInputText?: NullableStringFieldUpdateOperationsInput | string | null
    botOutputText?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ChallengeProgressUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    challengeType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ChallengeProgressUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    challengeType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ChallengeProgressUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    modeName?: StringFieldUpdateOperationsInput | string
    challengeType?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}