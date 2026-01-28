
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Reports
 * 
 */
export type Reports = $Result.DefaultSelection<Prisma.$ReportsPayload>
/**
 * Model Codes
 * 
 */
export type Codes = $Result.DefaultSelection<Prisma.$CodesPayload>
/**
 * Model Pallet
 * 
 */
export type Pallet = $Result.DefaultSelection<Prisma.$PalletPayload>
/**
 * Model Box
 * 
 */
export type Box = $Result.DefaultSelection<Prisma.$BoxPayload>
/**
 * Model Contractor
 * 
 */
export type Contractor = $Result.DefaultSelection<Prisma.$ContractorPayload>
/**
 * Model Nomenclature
 * 
 */
export type Nomenclature = $Result.DefaultSelection<Prisma.$NomenclaturePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const CodeStatus: {
  IN_STOCK: 'IN_STOCK',
  DAMAGED: 'DAMAGED',
  RESERVE: 'RESERVE',
  SHIPPED: 'SHIPPED'
};

export type CodeStatus = (typeof CodeStatus)[keyof typeof CodeStatus]


export const ReportStatus: {
  IN_STOCK: 'IN_STOCK',
  RESERVE: 'RESERVE',
  SHIPPED: 'SHIPPED'
};

export type ReportStatus = (typeof ReportStatus)[keyof typeof ReportStatus]


export const ReportStatusMarking: {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
};

export type ReportStatusMarking = (typeof ReportStatusMarking)[keyof typeof ReportStatusMarking]


export const PalletStatus: {
  ACTIVE: 'ACTIVE',
  SHIPPED: 'SHIPPED',
  RESERVE: 'RESERVE',
  EMPTY: 'EMPTY',
  ARCHIVED: 'ARCHIVED'
};

export type PalletStatus = (typeof PalletStatus)[keyof typeof PalletStatus]


export const BoxStatus: {
  ACTIVE: 'ACTIVE',
  SHIPPED: 'SHIPPED',
  RESERVE: 'RESERVE',
  EMPTY: 'EMPTY',
  ARCHIVED: 'ARCHIVED'
};

export type BoxStatus = (typeof BoxStatus)[keyof typeof BoxStatus]

}

export type CodeStatus = $Enums.CodeStatus

export const CodeStatus: typeof $Enums.CodeStatus

export type ReportStatus = $Enums.ReportStatus

export const ReportStatus: typeof $Enums.ReportStatus

export type ReportStatusMarking = $Enums.ReportStatusMarking

export const ReportStatusMarking: typeof $Enums.ReportStatusMarking

export type PalletStatus = $Enums.PalletStatus

export const PalletStatus: typeof $Enums.PalletStatus

export type BoxStatus = $Enums.BoxStatus

export const BoxStatus: typeof $Enums.BoxStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Reports
 * const reports = await prisma.reports.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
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
   * const prisma = new PrismaClient()
   * // Fetch zero or more Reports
   * const reports = await prisma.reports.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.reports`: Exposes CRUD operations for the **Reports** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reports
    * const reports = await prisma.reports.findMany()
    * ```
    */
  get reports(): Prisma.ReportsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.codes`: Exposes CRUD operations for the **Codes** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Codes
    * const codes = await prisma.codes.findMany()
    * ```
    */
  get codes(): Prisma.CodesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pallet`: Exposes CRUD operations for the **Pallet** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Pallets
    * const pallets = await prisma.pallet.findMany()
    * ```
    */
  get pallet(): Prisma.PalletDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.box`: Exposes CRUD operations for the **Box** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Boxes
    * const boxes = await prisma.box.findMany()
    * ```
    */
  get box(): Prisma.BoxDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.contractor`: Exposes CRUD operations for the **Contractor** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Contractors
    * const contractors = await prisma.contractor.findMany()
    * ```
    */
  get contractor(): Prisma.ContractorDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.nomenclature`: Exposes CRUD operations for the **Nomenclature** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Nomenclatures
    * const nomenclatures = await prisma.nomenclature.findMany()
    * ```
    */
  get nomenclature(): Prisma.NomenclatureDelegate<ExtArgs, ClientOptions>;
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
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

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
   * Prisma Client JS version: 6.16.2
   * Query Engine version: 1c57fdcd7e44b29b9313256c76699e91c3ac3c43
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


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
      (Without<T, U> & U) | (Without<U, T> & T)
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
    Reports: 'Reports',
    Codes: 'Codes',
    Pallet: 'Pallet',
    Box: 'Box',
    Contractor: 'Contractor',
    Nomenclature: 'Nomenclature'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "reports" | "codes" | "pallet" | "box" | "contractor" | "nomenclature"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Reports: {
        payload: Prisma.$ReportsPayload<ExtArgs>
        fields: Prisma.ReportsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReportsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReportsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          findFirst: {
            args: Prisma.ReportsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReportsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          findMany: {
            args: Prisma.ReportsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>[]
          }
          create: {
            args: Prisma.ReportsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          createMany: {
            args: Prisma.ReportsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReportsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>[]
          }
          delete: {
            args: Prisma.ReportsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          update: {
            args: Prisma.ReportsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          deleteMany: {
            args: Prisma.ReportsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReportsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReportsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>[]
          }
          upsert: {
            args: Prisma.ReportsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          aggregate: {
            args: Prisma.ReportsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReports>
          }
          groupBy: {
            args: Prisma.ReportsGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReportsGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReportsCountArgs<ExtArgs>
            result: $Utils.Optional<ReportsCountAggregateOutputType> | number
          }
        }
      }
      Codes: {
        payload: Prisma.$CodesPayload<ExtArgs>
        fields: Prisma.CodesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CodesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CodesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          findFirst: {
            args: Prisma.CodesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CodesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          findMany: {
            args: Prisma.CodesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>[]
          }
          create: {
            args: Prisma.CodesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          createMany: {
            args: Prisma.CodesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CodesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>[]
          }
          delete: {
            args: Prisma.CodesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          update: {
            args: Prisma.CodesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          deleteMany: {
            args: Prisma.CodesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CodesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CodesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>[]
          }
          upsert: {
            args: Prisma.CodesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          aggregate: {
            args: Prisma.CodesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCodes>
          }
          groupBy: {
            args: Prisma.CodesGroupByArgs<ExtArgs>
            result: $Utils.Optional<CodesGroupByOutputType>[]
          }
          count: {
            args: Prisma.CodesCountArgs<ExtArgs>
            result: $Utils.Optional<CodesCountAggregateOutputType> | number
          }
        }
      }
      Pallet: {
        payload: Prisma.$PalletPayload<ExtArgs>
        fields: Prisma.PalletFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PalletFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PalletFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload>
          }
          findFirst: {
            args: Prisma.PalletFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PalletFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload>
          }
          findMany: {
            args: Prisma.PalletFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload>[]
          }
          create: {
            args: Prisma.PalletCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload>
          }
          createMany: {
            args: Prisma.PalletCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PalletCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload>[]
          }
          delete: {
            args: Prisma.PalletDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload>
          }
          update: {
            args: Prisma.PalletUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload>
          }
          deleteMany: {
            args: Prisma.PalletDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PalletUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PalletUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload>[]
          }
          upsert: {
            args: Prisma.PalletUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PalletPayload>
          }
          aggregate: {
            args: Prisma.PalletAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePallet>
          }
          groupBy: {
            args: Prisma.PalletGroupByArgs<ExtArgs>
            result: $Utils.Optional<PalletGroupByOutputType>[]
          }
          count: {
            args: Prisma.PalletCountArgs<ExtArgs>
            result: $Utils.Optional<PalletCountAggregateOutputType> | number
          }
        }
      }
      Box: {
        payload: Prisma.$BoxPayload<ExtArgs>
        fields: Prisma.BoxFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BoxFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BoxFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload>
          }
          findFirst: {
            args: Prisma.BoxFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BoxFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload>
          }
          findMany: {
            args: Prisma.BoxFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload>[]
          }
          create: {
            args: Prisma.BoxCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload>
          }
          createMany: {
            args: Prisma.BoxCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BoxCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload>[]
          }
          delete: {
            args: Prisma.BoxDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload>
          }
          update: {
            args: Prisma.BoxUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload>
          }
          deleteMany: {
            args: Prisma.BoxDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BoxUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BoxUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload>[]
          }
          upsert: {
            args: Prisma.BoxUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BoxPayload>
          }
          aggregate: {
            args: Prisma.BoxAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBox>
          }
          groupBy: {
            args: Prisma.BoxGroupByArgs<ExtArgs>
            result: $Utils.Optional<BoxGroupByOutputType>[]
          }
          count: {
            args: Prisma.BoxCountArgs<ExtArgs>
            result: $Utils.Optional<BoxCountAggregateOutputType> | number
          }
        }
      }
      Contractor: {
        payload: Prisma.$ContractorPayload<ExtArgs>
        fields: Prisma.ContractorFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ContractorFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ContractorFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload>
          }
          findFirst: {
            args: Prisma.ContractorFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ContractorFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload>
          }
          findMany: {
            args: Prisma.ContractorFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload>[]
          }
          create: {
            args: Prisma.ContractorCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload>
          }
          createMany: {
            args: Prisma.ContractorCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ContractorCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload>[]
          }
          delete: {
            args: Prisma.ContractorDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload>
          }
          update: {
            args: Prisma.ContractorUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload>
          }
          deleteMany: {
            args: Prisma.ContractorDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ContractorUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ContractorUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload>[]
          }
          upsert: {
            args: Prisma.ContractorUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractorPayload>
          }
          aggregate: {
            args: Prisma.ContractorAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateContractor>
          }
          groupBy: {
            args: Prisma.ContractorGroupByArgs<ExtArgs>
            result: $Utils.Optional<ContractorGroupByOutputType>[]
          }
          count: {
            args: Prisma.ContractorCountArgs<ExtArgs>
            result: $Utils.Optional<ContractorCountAggregateOutputType> | number
          }
        }
      }
      Nomenclature: {
        payload: Prisma.$NomenclaturePayload<ExtArgs>
        fields: Prisma.NomenclatureFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NomenclatureFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NomenclatureFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload>
          }
          findFirst: {
            args: Prisma.NomenclatureFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NomenclatureFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload>
          }
          findMany: {
            args: Prisma.NomenclatureFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload>[]
          }
          create: {
            args: Prisma.NomenclatureCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload>
          }
          createMany: {
            args: Prisma.NomenclatureCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NomenclatureCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload>[]
          }
          delete: {
            args: Prisma.NomenclatureDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload>
          }
          update: {
            args: Prisma.NomenclatureUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload>
          }
          deleteMany: {
            args: Prisma.NomenclatureDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NomenclatureUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NomenclatureUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload>[]
          }
          upsert: {
            args: Prisma.NomenclatureUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NomenclaturePayload>
          }
          aggregate: {
            args: Prisma.NomenclatureAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNomenclature>
          }
          groupBy: {
            args: Prisma.NomenclatureGroupByArgs<ExtArgs>
            result: $Utils.Optional<NomenclatureGroupByOutputType>[]
          }
          count: {
            args: Prisma.NomenclatureCountArgs<ExtArgs>
            result: $Utils.Optional<NomenclatureCountAggregateOutputType> | number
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
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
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
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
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
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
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
  }
  export type GlobalOmitConfig = {
    reports?: ReportsOmit
    codes?: CodesOmit
    pallet?: PalletOmit
    box?: BoxOmit
    contractor?: ContractorOmit
    nomenclature?: NomenclatureOmit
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
   * Count Type ReportsCountOutputType
   */

  export type ReportsCountOutputType = {
    codes: number
    pallets: number
    boxes: number
  }

  export type ReportsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    codes?: boolean | ReportsCountOutputTypeCountCodesArgs
    pallets?: boolean | ReportsCountOutputTypeCountPalletsArgs
    boxes?: boolean | ReportsCountOutputTypeCountBoxesArgs
  }

  // Custom InputTypes
  /**
   * ReportsCountOutputType without action
   */
  export type ReportsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReportsCountOutputType
     */
    select?: ReportsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ReportsCountOutputType without action
   */
  export type ReportsCountOutputTypeCountCodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CodesWhereInput
  }

  /**
   * ReportsCountOutputType without action
   */
  export type ReportsCountOutputTypeCountPalletsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PalletWhereInput
  }

  /**
   * ReportsCountOutputType without action
   */
  export type ReportsCountOutputTypeCountBoxesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BoxWhereInput
  }


  /**
   * Count Type PalletCountOutputType
   */

  export type PalletCountOutputType = {
    boxes: number
  }

  export type PalletCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    boxes?: boolean | PalletCountOutputTypeCountBoxesArgs
  }

  // Custom InputTypes
  /**
   * PalletCountOutputType without action
   */
  export type PalletCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PalletCountOutputType
     */
    select?: PalletCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PalletCountOutputType without action
   */
  export type PalletCountOutputTypeCountBoxesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BoxWhereInput
  }


  /**
   * Count Type BoxCountOutputType
   */

  export type BoxCountOutputType = {
    codes: number
  }

  export type BoxCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    codes?: boolean | BoxCountOutputTypeCountCodesArgs
  }

  // Custom InputTypes
  /**
   * BoxCountOutputType without action
   */
  export type BoxCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BoxCountOutputType
     */
    select?: BoxCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BoxCountOutputType without action
   */
  export type BoxCountOutputTypeCountCodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CodesWhereInput
  }


  /**
   * Count Type ContractorCountOutputType
   */

  export type ContractorCountOutputType = {
    nomenclatures: number
  }

  export type ContractorCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    nomenclatures?: boolean | ContractorCountOutputTypeCountNomenclaturesArgs
  }

  // Custom InputTypes
  /**
   * ContractorCountOutputType without action
   */
  export type ContractorCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContractorCountOutputType
     */
    select?: ContractorCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ContractorCountOutputType without action
   */
  export type ContractorCountOutputTypeCountNomenclaturesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NomenclatureWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Reports
   */

  export type AggregateReports = {
    _count: ReportsCountAggregateOutputType | null
    _min: ReportsMinAggregateOutputType | null
    _max: ReportsMaxAggregateOutputType | null
  }

  export type ReportsMinAggregateOutputType = {
    id: string | null
    agent: string | null
    gtin: string | null
    bbd: string | null
    batch: string | null
    name: string | null
    description: string | null
    fullName: string | null
    productBarcode: string | null
    volume: string | null
    contractorEgaisId: string | null
    expirationDate: string | null
    alcoholPercent: string | null
    labelBox: string | null
    labelPallet: string | null
    dateManufacture: string | null
    productionPlan: string | null
    orderNumber: string | null
    qualityCertificate: string | null
    piecesPerPackage: string | null
    packagingPerPallet: string | null
    labelsPerBox: string | null
    labelsPerPallet: string | null
    nl: string | null
    adInfo1: string | null
    adInfo2: string | null
    operatingHours: string | null
    db: string | null
    docId: string | null
    status: $Enums.ReportStatus | null
    marking: $Enums.ReportStatusMarking | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ReportsMaxAggregateOutputType = {
    id: string | null
    agent: string | null
    gtin: string | null
    bbd: string | null
    batch: string | null
    name: string | null
    description: string | null
    fullName: string | null
    productBarcode: string | null
    volume: string | null
    contractorEgaisId: string | null
    expirationDate: string | null
    alcoholPercent: string | null
    labelBox: string | null
    labelPallet: string | null
    dateManufacture: string | null
    productionPlan: string | null
    orderNumber: string | null
    qualityCertificate: string | null
    piecesPerPackage: string | null
    packagingPerPallet: string | null
    labelsPerBox: string | null
    labelsPerPallet: string | null
    nl: string | null
    adInfo1: string | null
    adInfo2: string | null
    operatingHours: string | null
    db: string | null
    docId: string | null
    status: $Enums.ReportStatus | null
    marking: $Enums.ReportStatusMarking | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ReportsCountAggregateOutputType = {
    id: number
    agent: number
    gtin: number
    bbd: number
    batch: number
    name: number
    description: number
    fullName: number
    productBarcode: number
    volume: number
    contractorEgaisId: number
    expirationDate: number
    alcoholPercent: number
    labelBox: number
    labelPallet: number
    dateManufacture: number
    productionPlan: number
    orderNumber: number
    qualityCertificate: number
    piecesPerPackage: number
    packagingPerPallet: number
    labelsPerBox: number
    labelsPerPallet: number
    nl: number
    adInfo1: number
    adInfo2: number
    operatingHours: number
    db: number
    docId: number
    status: number
    marking: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ReportsMinAggregateInputType = {
    id?: true
    agent?: true
    gtin?: true
    bbd?: true
    batch?: true
    name?: true
    description?: true
    fullName?: true
    productBarcode?: true
    volume?: true
    contractorEgaisId?: true
    expirationDate?: true
    alcoholPercent?: true
    labelBox?: true
    labelPallet?: true
    dateManufacture?: true
    productionPlan?: true
    orderNumber?: true
    qualityCertificate?: true
    piecesPerPackage?: true
    packagingPerPallet?: true
    labelsPerBox?: true
    labelsPerPallet?: true
    nl?: true
    adInfo1?: true
    adInfo2?: true
    operatingHours?: true
    db?: true
    docId?: true
    status?: true
    marking?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ReportsMaxAggregateInputType = {
    id?: true
    agent?: true
    gtin?: true
    bbd?: true
    batch?: true
    name?: true
    description?: true
    fullName?: true
    productBarcode?: true
    volume?: true
    contractorEgaisId?: true
    expirationDate?: true
    alcoholPercent?: true
    labelBox?: true
    labelPallet?: true
    dateManufacture?: true
    productionPlan?: true
    orderNumber?: true
    qualityCertificate?: true
    piecesPerPackage?: true
    packagingPerPallet?: true
    labelsPerBox?: true
    labelsPerPallet?: true
    nl?: true
    adInfo1?: true
    adInfo2?: true
    operatingHours?: true
    db?: true
    docId?: true
    status?: true
    marking?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ReportsCountAggregateInputType = {
    id?: true
    agent?: true
    gtin?: true
    bbd?: true
    batch?: true
    name?: true
    description?: true
    fullName?: true
    productBarcode?: true
    volume?: true
    contractorEgaisId?: true
    expirationDate?: true
    alcoholPercent?: true
    labelBox?: true
    labelPallet?: true
    dateManufacture?: true
    productionPlan?: true
    orderNumber?: true
    qualityCertificate?: true
    piecesPerPackage?: true
    packagingPerPallet?: true
    labelsPerBox?: true
    labelsPerPallet?: true
    nl?: true
    adInfo1?: true
    adInfo2?: true
    operatingHours?: true
    db?: true
    docId?: true
    status?: true
    marking?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ReportsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reports to aggregate.
     */
    where?: ReportsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportsOrderByWithRelationInput | ReportsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReportsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reports
    **/
    _count?: true | ReportsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReportsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReportsMaxAggregateInputType
  }

  export type GetReportsAggregateType<T extends ReportsAggregateArgs> = {
        [P in keyof T & keyof AggregateReports]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReports[P]>
      : GetScalarType<T[P], AggregateReports[P]>
  }




  export type ReportsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReportsWhereInput
    orderBy?: ReportsOrderByWithAggregationInput | ReportsOrderByWithAggregationInput[]
    by: ReportsScalarFieldEnum[] | ReportsScalarFieldEnum
    having?: ReportsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReportsCountAggregateInputType | true
    _min?: ReportsMinAggregateInputType
    _max?: ReportsMaxAggregateInputType
  }

  export type ReportsGroupByOutputType = {
    id: string
    agent: string | null
    gtin: string
    bbd: string
    batch: string | null
    name: string | null
    description: string | null
    fullName: string | null
    productBarcode: string | null
    volume: string | null
    contractorEgaisId: string | null
    expirationDate: string | null
    alcoholPercent: string | null
    labelBox: string | null
    labelPallet: string | null
    dateManufacture: string | null
    productionPlan: string | null
    orderNumber: string | null
    qualityCertificate: string | null
    piecesPerPackage: string | null
    packagingPerPallet: string | null
    labelsPerBox: string | null
    labelsPerPallet: string | null
    nl: string | null
    adInfo1: string | null
    adInfo2: string | null
    operatingHours: string | null
    db: string | null
    docId: string | null
    status: $Enums.ReportStatus
    marking: $Enums.ReportStatusMarking
    createdAt: Date
    updatedAt: Date
    _count: ReportsCountAggregateOutputType | null
    _min: ReportsMinAggregateOutputType | null
    _max: ReportsMaxAggregateOutputType | null
  }

  type GetReportsGroupByPayload<T extends ReportsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReportsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReportsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReportsGroupByOutputType[P]>
            : GetScalarType<T[P], ReportsGroupByOutputType[P]>
        }
      >
    >


  export type ReportsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    agent?: boolean
    gtin?: boolean
    bbd?: boolean
    batch?: boolean
    name?: boolean
    description?: boolean
    fullName?: boolean
    productBarcode?: boolean
    volume?: boolean
    contractorEgaisId?: boolean
    expirationDate?: boolean
    alcoholPercent?: boolean
    labelBox?: boolean
    labelPallet?: boolean
    dateManufacture?: boolean
    productionPlan?: boolean
    orderNumber?: boolean
    qualityCertificate?: boolean
    piecesPerPackage?: boolean
    packagingPerPallet?: boolean
    labelsPerBox?: boolean
    labelsPerPallet?: boolean
    nl?: boolean
    adInfo1?: boolean
    adInfo2?: boolean
    operatingHours?: boolean
    db?: boolean
    docId?: boolean
    status?: boolean
    marking?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    codes?: boolean | Reports$codesArgs<ExtArgs>
    pallets?: boolean | Reports$palletsArgs<ExtArgs>
    boxes?: boolean | Reports$boxesArgs<ExtArgs>
    _count?: boolean | ReportsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reports"]>

  export type ReportsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    agent?: boolean
    gtin?: boolean
    bbd?: boolean
    batch?: boolean
    name?: boolean
    description?: boolean
    fullName?: boolean
    productBarcode?: boolean
    volume?: boolean
    contractorEgaisId?: boolean
    expirationDate?: boolean
    alcoholPercent?: boolean
    labelBox?: boolean
    labelPallet?: boolean
    dateManufacture?: boolean
    productionPlan?: boolean
    orderNumber?: boolean
    qualityCertificate?: boolean
    piecesPerPackage?: boolean
    packagingPerPallet?: boolean
    labelsPerBox?: boolean
    labelsPerPallet?: boolean
    nl?: boolean
    adInfo1?: boolean
    adInfo2?: boolean
    operatingHours?: boolean
    db?: boolean
    docId?: boolean
    status?: boolean
    marking?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["reports"]>

  export type ReportsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    agent?: boolean
    gtin?: boolean
    bbd?: boolean
    batch?: boolean
    name?: boolean
    description?: boolean
    fullName?: boolean
    productBarcode?: boolean
    volume?: boolean
    contractorEgaisId?: boolean
    expirationDate?: boolean
    alcoholPercent?: boolean
    labelBox?: boolean
    labelPallet?: boolean
    dateManufacture?: boolean
    productionPlan?: boolean
    orderNumber?: boolean
    qualityCertificate?: boolean
    piecesPerPackage?: boolean
    packagingPerPallet?: boolean
    labelsPerBox?: boolean
    labelsPerPallet?: boolean
    nl?: boolean
    adInfo1?: boolean
    adInfo2?: boolean
    operatingHours?: boolean
    db?: boolean
    docId?: boolean
    status?: boolean
    marking?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["reports"]>

  export type ReportsSelectScalar = {
    id?: boolean
    agent?: boolean
    gtin?: boolean
    bbd?: boolean
    batch?: boolean
    name?: boolean
    description?: boolean
    fullName?: boolean
    productBarcode?: boolean
    volume?: boolean
    contractorEgaisId?: boolean
    expirationDate?: boolean
    alcoholPercent?: boolean
    labelBox?: boolean
    labelPallet?: boolean
    dateManufacture?: boolean
    productionPlan?: boolean
    orderNumber?: boolean
    qualityCertificate?: boolean
    piecesPerPackage?: boolean
    packagingPerPallet?: boolean
    labelsPerBox?: boolean
    labelsPerPallet?: boolean
    nl?: boolean
    adInfo1?: boolean
    adInfo2?: boolean
    operatingHours?: boolean
    db?: boolean
    docId?: boolean
    status?: boolean
    marking?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ReportsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "agent" | "gtin" | "bbd" | "batch" | "name" | "description" | "fullName" | "productBarcode" | "volume" | "contractorEgaisId" | "expirationDate" | "alcoholPercent" | "labelBox" | "labelPallet" | "dateManufacture" | "productionPlan" | "orderNumber" | "qualityCertificate" | "piecesPerPackage" | "packagingPerPallet" | "labelsPerBox" | "labelsPerPallet" | "nl" | "adInfo1" | "adInfo2" | "operatingHours" | "db" | "docId" | "status" | "marking" | "createdAt" | "updatedAt", ExtArgs["result"]["reports"]>
  export type ReportsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    codes?: boolean | Reports$codesArgs<ExtArgs>
    pallets?: boolean | Reports$palletsArgs<ExtArgs>
    boxes?: boolean | Reports$boxesArgs<ExtArgs>
    _count?: boolean | ReportsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ReportsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ReportsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ReportsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Reports"
    objects: {
      codes: Prisma.$CodesPayload<ExtArgs>[]
      pallets: Prisma.$PalletPayload<ExtArgs>[]
      boxes: Prisma.$BoxPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      agent: string | null
      gtin: string
      bbd: string
      batch: string | null
      name: string | null
      description: string | null
      fullName: string | null
      productBarcode: string | null
      volume: string | null
      contractorEgaisId: string | null
      expirationDate: string | null
      alcoholPercent: string | null
      labelBox: string | null
      labelPallet: string | null
      dateManufacture: string | null
      productionPlan: string | null
      orderNumber: string | null
      qualityCertificate: string | null
      piecesPerPackage: string | null
      packagingPerPallet: string | null
      labelsPerBox: string | null
      labelsPerPallet: string | null
      nl: string | null
      adInfo1: string | null
      adInfo2: string | null
      operatingHours: string | null
      db: string | null
      docId: string | null
      status: $Enums.ReportStatus
      marking: $Enums.ReportStatusMarking
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["reports"]>
    composites: {}
  }

  type ReportsGetPayload<S extends boolean | null | undefined | ReportsDefaultArgs> = $Result.GetResult<Prisma.$ReportsPayload, S>

  type ReportsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReportsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReportsCountAggregateInputType | true
    }

  export interface ReportsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Reports'], meta: { name: 'Reports' } }
    /**
     * Find zero or one Reports that matches the filter.
     * @param {ReportsFindUniqueArgs} args - Arguments to find a Reports
     * @example
     * // Get one Reports
     * const reports = await prisma.reports.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReportsFindUniqueArgs>(args: SelectSubset<T, ReportsFindUniqueArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Reports that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReportsFindUniqueOrThrowArgs} args - Arguments to find a Reports
     * @example
     * // Get one Reports
     * const reports = await prisma.reports.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReportsFindUniqueOrThrowArgs>(args: SelectSubset<T, ReportsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsFindFirstArgs} args - Arguments to find a Reports
     * @example
     * // Get one Reports
     * const reports = await prisma.reports.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReportsFindFirstArgs>(args?: SelectSubset<T, ReportsFindFirstArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reports that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsFindFirstOrThrowArgs} args - Arguments to find a Reports
     * @example
     * // Get one Reports
     * const reports = await prisma.reports.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReportsFindFirstOrThrowArgs>(args?: SelectSubset<T, ReportsFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reports
     * const reports = await prisma.reports.findMany()
     * 
     * // Get first 10 Reports
     * const reports = await prisma.reports.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reportsWithIdOnly = await prisma.reports.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReportsFindManyArgs>(args?: SelectSubset<T, ReportsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Reports.
     * @param {ReportsCreateArgs} args - Arguments to create a Reports.
     * @example
     * // Create one Reports
     * const Reports = await prisma.reports.create({
     *   data: {
     *     // ... data to create a Reports
     *   }
     * })
     * 
     */
    create<T extends ReportsCreateArgs>(args: SelectSubset<T, ReportsCreateArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reports.
     * @param {ReportsCreateManyArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const reports = await prisma.reports.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReportsCreateManyArgs>(args?: SelectSubset<T, ReportsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Reports and returns the data saved in the database.
     * @param {ReportsCreateManyAndReturnArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const reports = await prisma.reports.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Reports and only return the `id`
     * const reportsWithIdOnly = await prisma.reports.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReportsCreateManyAndReturnArgs>(args?: SelectSubset<T, ReportsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Reports.
     * @param {ReportsDeleteArgs} args - Arguments to delete one Reports.
     * @example
     * // Delete one Reports
     * const Reports = await prisma.reports.delete({
     *   where: {
     *     // ... filter to delete one Reports
     *   }
     * })
     * 
     */
    delete<T extends ReportsDeleteArgs>(args: SelectSubset<T, ReportsDeleteArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Reports.
     * @param {ReportsUpdateArgs} args - Arguments to update one Reports.
     * @example
     * // Update one Reports
     * const reports = await prisma.reports.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReportsUpdateArgs>(args: SelectSubset<T, ReportsUpdateArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reports.
     * @param {ReportsDeleteManyArgs} args - Arguments to filter Reports to delete.
     * @example
     * // Delete a few Reports
     * const { count } = await prisma.reports.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReportsDeleteManyArgs>(args?: SelectSubset<T, ReportsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reports
     * const reports = await prisma.reports.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReportsUpdateManyArgs>(args: SelectSubset<T, ReportsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports and returns the data updated in the database.
     * @param {ReportsUpdateManyAndReturnArgs} args - Arguments to update many Reports.
     * @example
     * // Update many Reports
     * const reports = await prisma.reports.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Reports and only return the `id`
     * const reportsWithIdOnly = await prisma.reports.updateManyAndReturn({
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
    updateManyAndReturn<T extends ReportsUpdateManyAndReturnArgs>(args: SelectSubset<T, ReportsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Reports.
     * @param {ReportsUpsertArgs} args - Arguments to update or create a Reports.
     * @example
     * // Update or create a Reports
     * const reports = await prisma.reports.upsert({
     *   create: {
     *     // ... data to create a Reports
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Reports we want to update
     *   }
     * })
     */
    upsert<T extends ReportsUpsertArgs>(args: SelectSubset<T, ReportsUpsertArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsCountArgs} args - Arguments to filter Reports to count.
     * @example
     * // Count the number of Reports
     * const count = await prisma.reports.count({
     *   where: {
     *     // ... the filter for the Reports we want to count
     *   }
     * })
    **/
    count<T extends ReportsCountArgs>(
      args?: Subset<T, ReportsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReportsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ReportsAggregateArgs>(args: Subset<T, ReportsAggregateArgs>): Prisma.PrismaPromise<GetReportsAggregateType<T>>

    /**
     * Group by Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsGroupByArgs} args - Group by arguments.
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
      T extends ReportsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReportsGroupByArgs['orderBy'] }
        : { orderBy?: ReportsGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ReportsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReportsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Reports model
   */
  readonly fields: ReportsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Reports.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReportsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    codes<T extends Reports$codesArgs<ExtArgs> = {}>(args?: Subset<T, Reports$codesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    pallets<T extends Reports$palletsArgs<ExtArgs> = {}>(args?: Subset<T, Reports$palletsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    boxes<T extends Reports$boxesArgs<ExtArgs> = {}>(args?: Subset<T, Reports$boxesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Reports model
   */
  interface ReportsFieldRefs {
    readonly id: FieldRef<"Reports", 'String'>
    readonly agent: FieldRef<"Reports", 'String'>
    readonly gtin: FieldRef<"Reports", 'String'>
    readonly bbd: FieldRef<"Reports", 'String'>
    readonly batch: FieldRef<"Reports", 'String'>
    readonly name: FieldRef<"Reports", 'String'>
    readonly description: FieldRef<"Reports", 'String'>
    readonly fullName: FieldRef<"Reports", 'String'>
    readonly productBarcode: FieldRef<"Reports", 'String'>
    readonly volume: FieldRef<"Reports", 'String'>
    readonly contractorEgaisId: FieldRef<"Reports", 'String'>
    readonly expirationDate: FieldRef<"Reports", 'String'>
    readonly alcoholPercent: FieldRef<"Reports", 'String'>
    readonly labelBox: FieldRef<"Reports", 'String'>
    readonly labelPallet: FieldRef<"Reports", 'String'>
    readonly dateManufacture: FieldRef<"Reports", 'String'>
    readonly productionPlan: FieldRef<"Reports", 'String'>
    readonly orderNumber: FieldRef<"Reports", 'String'>
    readonly qualityCertificate: FieldRef<"Reports", 'String'>
    readonly piecesPerPackage: FieldRef<"Reports", 'String'>
    readonly packagingPerPallet: FieldRef<"Reports", 'String'>
    readonly labelsPerBox: FieldRef<"Reports", 'String'>
    readonly labelsPerPallet: FieldRef<"Reports", 'String'>
    readonly nl: FieldRef<"Reports", 'String'>
    readonly adInfo1: FieldRef<"Reports", 'String'>
    readonly adInfo2: FieldRef<"Reports", 'String'>
    readonly operatingHours: FieldRef<"Reports", 'String'>
    readonly db: FieldRef<"Reports", 'String'>
    readonly docId: FieldRef<"Reports", 'String'>
    readonly status: FieldRef<"Reports", 'ReportStatus'>
    readonly marking: FieldRef<"Reports", 'ReportStatusMarking'>
    readonly createdAt: FieldRef<"Reports", 'DateTime'>
    readonly updatedAt: FieldRef<"Reports", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Reports findUnique
   */
  export type ReportsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where: ReportsWhereUniqueInput
  }

  /**
   * Reports findUniqueOrThrow
   */
  export type ReportsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where: ReportsWhereUniqueInput
  }

  /**
   * Reports findFirst
   */
  export type ReportsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportsOrderByWithRelationInput | ReportsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportsScalarFieldEnum | ReportsScalarFieldEnum[]
  }

  /**
   * Reports findFirstOrThrow
   */
  export type ReportsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportsOrderByWithRelationInput | ReportsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportsScalarFieldEnum | ReportsScalarFieldEnum[]
  }

  /**
   * Reports findMany
   */
  export type ReportsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportsOrderByWithRelationInput | ReportsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reports.
     */
    cursor?: ReportsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    distinct?: ReportsScalarFieldEnum | ReportsScalarFieldEnum[]
  }

  /**
   * Reports create
   */
  export type ReportsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * The data needed to create a Reports.
     */
    data: XOR<ReportsCreateInput, ReportsUncheckedCreateInput>
  }

  /**
   * Reports createMany
   */
  export type ReportsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reports.
     */
    data: ReportsCreateManyInput | ReportsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Reports createManyAndReturn
   */
  export type ReportsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * The data used to create many Reports.
     */
    data: ReportsCreateManyInput | ReportsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Reports update
   */
  export type ReportsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * The data needed to update a Reports.
     */
    data: XOR<ReportsUpdateInput, ReportsUncheckedUpdateInput>
    /**
     * Choose, which Reports to update.
     */
    where: ReportsWhereUniqueInput
  }

  /**
   * Reports updateMany
   */
  export type ReportsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportsUpdateManyMutationInput, ReportsUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportsWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
  }

  /**
   * Reports updateManyAndReturn
   */
  export type ReportsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportsUpdateManyMutationInput, ReportsUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportsWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
  }

  /**
   * Reports upsert
   */
  export type ReportsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * The filter to search for the Reports to update in case it exists.
     */
    where: ReportsWhereUniqueInput
    /**
     * In case the Reports found by the `where` argument doesn't exist, create a new Reports with this data.
     */
    create: XOR<ReportsCreateInput, ReportsUncheckedCreateInput>
    /**
     * In case the Reports was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReportsUpdateInput, ReportsUncheckedUpdateInput>
  }

  /**
   * Reports delete
   */
  export type ReportsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter which Reports to delete.
     */
    where: ReportsWhereUniqueInput
  }

  /**
   * Reports deleteMany
   */
  export type ReportsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reports to delete
     */
    where?: ReportsWhereInput
    /**
     * Limit how many Reports to delete.
     */
    limit?: number
  }

  /**
   * Reports.codes
   */
  export type Reports$codesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    where?: CodesWhereInput
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    cursor?: CodesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CodesScalarFieldEnum | CodesScalarFieldEnum[]
  }

  /**
   * Reports.pallets
   */
  export type Reports$palletsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    where?: PalletWhereInput
    orderBy?: PalletOrderByWithRelationInput | PalletOrderByWithRelationInput[]
    cursor?: PalletWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PalletScalarFieldEnum | PalletScalarFieldEnum[]
  }

  /**
   * Reports.boxes
   */
  export type Reports$boxesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    where?: BoxWhereInput
    orderBy?: BoxOrderByWithRelationInput | BoxOrderByWithRelationInput[]
    cursor?: BoxWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BoxScalarFieldEnum | BoxScalarFieldEnum[]
  }

  /**
   * Reports without action
   */
  export type ReportsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
  }


  /**
   * Model Codes
   */

  export type AggregateCodes = {
    _count: CodesCountAggregateOutputType | null
    _avg: CodesAvgAggregateOutputType | null
    _sum: CodesSumAggregateOutputType | null
    _min: CodesMinAggregateOutputType | null
    _max: CodesMaxAggregateOutputType | null
  }

  export type CodesAvgAggregateOutputType = {
    boxNumber: number | null
    palletNumber: number | null
  }

  export type CodesSumAggregateOutputType = {
    boxNumber: number | null
    palletNumber: number | null
  }

  export type CodesMinAggregateOutputType = {
    id: string | null
    code: string | null
    boxNumber: number | null
    boxLabel: string | null
    palletNumber: number | null
    palletLabel: string | null
    status: $Enums.CodeStatus | null
    reportId: string | null
    boxId: string | null
  }

  export type CodesMaxAggregateOutputType = {
    id: string | null
    code: string | null
    boxNumber: number | null
    boxLabel: string | null
    palletNumber: number | null
    palletLabel: string | null
    status: $Enums.CodeStatus | null
    reportId: string | null
    boxId: string | null
  }

  export type CodesCountAggregateOutputType = {
    id: number
    code: number
    boxNumber: number
    boxLabel: number
    palletNumber: number
    palletLabel: number
    status: number
    reportId: number
    boxId: number
    _all: number
  }


  export type CodesAvgAggregateInputType = {
    boxNumber?: true
    palletNumber?: true
  }

  export type CodesSumAggregateInputType = {
    boxNumber?: true
    palletNumber?: true
  }

  export type CodesMinAggregateInputType = {
    id?: true
    code?: true
    boxNumber?: true
    boxLabel?: true
    palletNumber?: true
    palletLabel?: true
    status?: true
    reportId?: true
    boxId?: true
  }

  export type CodesMaxAggregateInputType = {
    id?: true
    code?: true
    boxNumber?: true
    boxLabel?: true
    palletNumber?: true
    palletLabel?: true
    status?: true
    reportId?: true
    boxId?: true
  }

  export type CodesCountAggregateInputType = {
    id?: true
    code?: true
    boxNumber?: true
    boxLabel?: true
    palletNumber?: true
    palletLabel?: true
    status?: true
    reportId?: true
    boxId?: true
    _all?: true
  }

  export type CodesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Codes to aggregate.
     */
    where?: CodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Codes to fetch.
     */
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Codes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Codes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Codes
    **/
    _count?: true | CodesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CodesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CodesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CodesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CodesMaxAggregateInputType
  }

  export type GetCodesAggregateType<T extends CodesAggregateArgs> = {
        [P in keyof T & keyof AggregateCodes]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCodes[P]>
      : GetScalarType<T[P], AggregateCodes[P]>
  }




  export type CodesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CodesWhereInput
    orderBy?: CodesOrderByWithAggregationInput | CodesOrderByWithAggregationInput[]
    by: CodesScalarFieldEnum[] | CodesScalarFieldEnum
    having?: CodesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CodesCountAggregateInputType | true
    _avg?: CodesAvgAggregateInputType
    _sum?: CodesSumAggregateInputType
    _min?: CodesMinAggregateInputType
    _max?: CodesMaxAggregateInputType
  }

  export type CodesGroupByOutputType = {
    id: string
    code: string
    boxNumber: number | null
    boxLabel: string | null
    palletNumber: number | null
    palletLabel: string | null
    status: $Enums.CodeStatus
    reportId: string
    boxId: string | null
    _count: CodesCountAggregateOutputType | null
    _avg: CodesAvgAggregateOutputType | null
    _sum: CodesSumAggregateOutputType | null
    _min: CodesMinAggregateOutputType | null
    _max: CodesMaxAggregateOutputType | null
  }

  type GetCodesGroupByPayload<T extends CodesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CodesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CodesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CodesGroupByOutputType[P]>
            : GetScalarType<T[P], CodesGroupByOutputType[P]>
        }
      >
    >


  export type CodesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    boxId?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    box?: boolean | Codes$boxArgs<ExtArgs>
  }, ExtArgs["result"]["codes"]>

  export type CodesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    boxId?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    box?: boolean | Codes$boxArgs<ExtArgs>
  }, ExtArgs["result"]["codes"]>

  export type CodesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    boxId?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    box?: boolean | Codes$boxArgs<ExtArgs>
  }, ExtArgs["result"]["codes"]>

  export type CodesSelectScalar = {
    id?: boolean
    code?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    boxId?: boolean
  }

  export type CodesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "boxNumber" | "boxLabel" | "palletNumber" | "palletLabel" | "status" | "reportId" | "boxId", ExtArgs["result"]["codes"]>
  export type CodesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    box?: boolean | Codes$boxArgs<ExtArgs>
  }
  export type CodesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    box?: boolean | Codes$boxArgs<ExtArgs>
  }
  export type CodesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    box?: boolean | Codes$boxArgs<ExtArgs>
  }

  export type $CodesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Codes"
    objects: {
      report: Prisma.$ReportsPayload<ExtArgs>
      box: Prisma.$BoxPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      boxNumber: number | null
      boxLabel: string | null
      palletNumber: number | null
      palletLabel: string | null
      status: $Enums.CodeStatus
      reportId: string
      boxId: string | null
    }, ExtArgs["result"]["codes"]>
    composites: {}
  }

  type CodesGetPayload<S extends boolean | null | undefined | CodesDefaultArgs> = $Result.GetResult<Prisma.$CodesPayload, S>

  type CodesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CodesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CodesCountAggregateInputType | true
    }

  export interface CodesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Codes'], meta: { name: 'Codes' } }
    /**
     * Find zero or one Codes that matches the filter.
     * @param {CodesFindUniqueArgs} args - Arguments to find a Codes
     * @example
     * // Get one Codes
     * const codes = await prisma.codes.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CodesFindUniqueArgs>(args: SelectSubset<T, CodesFindUniqueArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Codes that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CodesFindUniqueOrThrowArgs} args - Arguments to find a Codes
     * @example
     * // Get one Codes
     * const codes = await prisma.codes.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CodesFindUniqueOrThrowArgs>(args: SelectSubset<T, CodesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Codes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesFindFirstArgs} args - Arguments to find a Codes
     * @example
     * // Get one Codes
     * const codes = await prisma.codes.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CodesFindFirstArgs>(args?: SelectSubset<T, CodesFindFirstArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Codes that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesFindFirstOrThrowArgs} args - Arguments to find a Codes
     * @example
     * // Get one Codes
     * const codes = await prisma.codes.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CodesFindFirstOrThrowArgs>(args?: SelectSubset<T, CodesFindFirstOrThrowArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Codes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Codes
     * const codes = await prisma.codes.findMany()
     * 
     * // Get first 10 Codes
     * const codes = await prisma.codes.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const codesWithIdOnly = await prisma.codes.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CodesFindManyArgs>(args?: SelectSubset<T, CodesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Codes.
     * @param {CodesCreateArgs} args - Arguments to create a Codes.
     * @example
     * // Create one Codes
     * const Codes = await prisma.codes.create({
     *   data: {
     *     // ... data to create a Codes
     *   }
     * })
     * 
     */
    create<T extends CodesCreateArgs>(args: SelectSubset<T, CodesCreateArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Codes.
     * @param {CodesCreateManyArgs} args - Arguments to create many Codes.
     * @example
     * // Create many Codes
     * const codes = await prisma.codes.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CodesCreateManyArgs>(args?: SelectSubset<T, CodesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Codes and returns the data saved in the database.
     * @param {CodesCreateManyAndReturnArgs} args - Arguments to create many Codes.
     * @example
     * // Create many Codes
     * const codes = await prisma.codes.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Codes and only return the `id`
     * const codesWithIdOnly = await prisma.codes.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CodesCreateManyAndReturnArgs>(args?: SelectSubset<T, CodesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Codes.
     * @param {CodesDeleteArgs} args - Arguments to delete one Codes.
     * @example
     * // Delete one Codes
     * const Codes = await prisma.codes.delete({
     *   where: {
     *     // ... filter to delete one Codes
     *   }
     * })
     * 
     */
    delete<T extends CodesDeleteArgs>(args: SelectSubset<T, CodesDeleteArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Codes.
     * @param {CodesUpdateArgs} args - Arguments to update one Codes.
     * @example
     * // Update one Codes
     * const codes = await prisma.codes.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CodesUpdateArgs>(args: SelectSubset<T, CodesUpdateArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Codes.
     * @param {CodesDeleteManyArgs} args - Arguments to filter Codes to delete.
     * @example
     * // Delete a few Codes
     * const { count } = await prisma.codes.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CodesDeleteManyArgs>(args?: SelectSubset<T, CodesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Codes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Codes
     * const codes = await prisma.codes.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CodesUpdateManyArgs>(args: SelectSubset<T, CodesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Codes and returns the data updated in the database.
     * @param {CodesUpdateManyAndReturnArgs} args - Arguments to update many Codes.
     * @example
     * // Update many Codes
     * const codes = await prisma.codes.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Codes and only return the `id`
     * const codesWithIdOnly = await prisma.codes.updateManyAndReturn({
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
    updateManyAndReturn<T extends CodesUpdateManyAndReturnArgs>(args: SelectSubset<T, CodesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Codes.
     * @param {CodesUpsertArgs} args - Arguments to update or create a Codes.
     * @example
     * // Update or create a Codes
     * const codes = await prisma.codes.upsert({
     *   create: {
     *     // ... data to create a Codes
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Codes we want to update
     *   }
     * })
     */
    upsert<T extends CodesUpsertArgs>(args: SelectSubset<T, CodesUpsertArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Codes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesCountArgs} args - Arguments to filter Codes to count.
     * @example
     * // Count the number of Codes
     * const count = await prisma.codes.count({
     *   where: {
     *     // ... the filter for the Codes we want to count
     *   }
     * })
    **/
    count<T extends CodesCountArgs>(
      args?: Subset<T, CodesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CodesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Codes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CodesAggregateArgs>(args: Subset<T, CodesAggregateArgs>): Prisma.PrismaPromise<GetCodesAggregateType<T>>

    /**
     * Group by Codes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesGroupByArgs} args - Group by arguments.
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
      T extends CodesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CodesGroupByArgs['orderBy'] }
        : { orderBy?: CodesGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CodesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCodesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Codes model
   */
  readonly fields: CodesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Codes.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CodesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    report<T extends ReportsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ReportsDefaultArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    box<T extends Codes$boxArgs<ExtArgs> = {}>(args?: Subset<T, Codes$boxArgs<ExtArgs>>): Prisma__BoxClient<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Codes model
   */
  interface CodesFieldRefs {
    readonly id: FieldRef<"Codes", 'String'>
    readonly code: FieldRef<"Codes", 'String'>
    readonly boxNumber: FieldRef<"Codes", 'Int'>
    readonly boxLabel: FieldRef<"Codes", 'String'>
    readonly palletNumber: FieldRef<"Codes", 'Int'>
    readonly palletLabel: FieldRef<"Codes", 'String'>
    readonly status: FieldRef<"Codes", 'CodeStatus'>
    readonly reportId: FieldRef<"Codes", 'String'>
    readonly boxId: FieldRef<"Codes", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Codes findUnique
   */
  export type CodesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where: CodesWhereUniqueInput
  }

  /**
   * Codes findUniqueOrThrow
   */
  export type CodesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where: CodesWhereUniqueInput
  }

  /**
   * Codes findFirst
   */
  export type CodesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where?: CodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Codes to fetch.
     */
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Codes.
     */
    cursor?: CodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Codes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Codes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Codes.
     */
    distinct?: CodesScalarFieldEnum | CodesScalarFieldEnum[]
  }

  /**
   * Codes findFirstOrThrow
   */
  export type CodesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where?: CodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Codes to fetch.
     */
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Codes.
     */
    cursor?: CodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Codes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Codes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Codes.
     */
    distinct?: CodesScalarFieldEnum | CodesScalarFieldEnum[]
  }

  /**
   * Codes findMany
   */
  export type CodesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where?: CodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Codes to fetch.
     */
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Codes.
     */
    cursor?: CodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Codes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Codes.
     */
    skip?: number
    distinct?: CodesScalarFieldEnum | CodesScalarFieldEnum[]
  }

  /**
   * Codes create
   */
  export type CodesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * The data needed to create a Codes.
     */
    data: XOR<CodesCreateInput, CodesUncheckedCreateInput>
  }

  /**
   * Codes createMany
   */
  export type CodesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Codes.
     */
    data: CodesCreateManyInput | CodesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Codes createManyAndReturn
   */
  export type CodesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * The data used to create many Codes.
     */
    data: CodesCreateManyInput | CodesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Codes update
   */
  export type CodesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * The data needed to update a Codes.
     */
    data: XOR<CodesUpdateInput, CodesUncheckedUpdateInput>
    /**
     * Choose, which Codes to update.
     */
    where: CodesWhereUniqueInput
  }

  /**
   * Codes updateMany
   */
  export type CodesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Codes.
     */
    data: XOR<CodesUpdateManyMutationInput, CodesUncheckedUpdateManyInput>
    /**
     * Filter which Codes to update
     */
    where?: CodesWhereInput
    /**
     * Limit how many Codes to update.
     */
    limit?: number
  }

  /**
   * Codes updateManyAndReturn
   */
  export type CodesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * The data used to update Codes.
     */
    data: XOR<CodesUpdateManyMutationInput, CodesUncheckedUpdateManyInput>
    /**
     * Filter which Codes to update
     */
    where?: CodesWhereInput
    /**
     * Limit how many Codes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Codes upsert
   */
  export type CodesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * The filter to search for the Codes to update in case it exists.
     */
    where: CodesWhereUniqueInput
    /**
     * In case the Codes found by the `where` argument doesn't exist, create a new Codes with this data.
     */
    create: XOR<CodesCreateInput, CodesUncheckedCreateInput>
    /**
     * In case the Codes was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CodesUpdateInput, CodesUncheckedUpdateInput>
  }

  /**
   * Codes delete
   */
  export type CodesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter which Codes to delete.
     */
    where: CodesWhereUniqueInput
  }

  /**
   * Codes deleteMany
   */
  export type CodesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Codes to delete
     */
    where?: CodesWhereInput
    /**
     * Limit how many Codes to delete.
     */
    limit?: number
  }

  /**
   * Codes.box
   */
  export type Codes$boxArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    where?: BoxWhereInput
  }

  /**
   * Codes without action
   */
  export type CodesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
  }


  /**
   * Model Pallet
   */

  export type AggregatePallet = {
    _count: PalletCountAggregateOutputType | null
    _avg: PalletAvgAggregateOutputType | null
    _sum: PalletSumAggregateOutputType | null
    _min: PalletMinAggregateOutputType | null
    _max: PalletMaxAggregateOutputType | null
  }

  export type PalletAvgAggregateOutputType = {
    palletNumber: number | null
  }

  export type PalletSumAggregateOutputType = {
    palletNumber: number | null
  }

  export type PalletMinAggregateOutputType = {
    id: string | null
    palletNumber: number | null
    palletLabel: string | null
    status: $Enums.PalletStatus | null
    reportId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PalletMaxAggregateOutputType = {
    id: string | null
    palletNumber: number | null
    palletLabel: string | null
    status: $Enums.PalletStatus | null
    reportId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PalletCountAggregateOutputType = {
    id: number
    palletNumber: number
    palletLabel: number
    status: number
    reportId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PalletAvgAggregateInputType = {
    palletNumber?: true
  }

  export type PalletSumAggregateInputType = {
    palletNumber?: true
  }

  export type PalletMinAggregateInputType = {
    id?: true
    palletNumber?: true
    palletLabel?: true
    status?: true
    reportId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PalletMaxAggregateInputType = {
    id?: true
    palletNumber?: true
    palletLabel?: true
    status?: true
    reportId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PalletCountAggregateInputType = {
    id?: true
    palletNumber?: true
    palletLabel?: true
    status?: true
    reportId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PalletAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pallet to aggregate.
     */
    where?: PalletWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pallets to fetch.
     */
    orderBy?: PalletOrderByWithRelationInput | PalletOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PalletWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pallets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pallets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Pallets
    **/
    _count?: true | PalletCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PalletAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PalletSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PalletMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PalletMaxAggregateInputType
  }

  export type GetPalletAggregateType<T extends PalletAggregateArgs> = {
        [P in keyof T & keyof AggregatePallet]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePallet[P]>
      : GetScalarType<T[P], AggregatePallet[P]>
  }




  export type PalletGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PalletWhereInput
    orderBy?: PalletOrderByWithAggregationInput | PalletOrderByWithAggregationInput[]
    by: PalletScalarFieldEnum[] | PalletScalarFieldEnum
    having?: PalletScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PalletCountAggregateInputType | true
    _avg?: PalletAvgAggregateInputType
    _sum?: PalletSumAggregateInputType
    _min?: PalletMinAggregateInputType
    _max?: PalletMaxAggregateInputType
  }

  export type PalletGroupByOutputType = {
    id: string
    palletNumber: number | null
    palletLabel: string | null
    status: $Enums.PalletStatus
    reportId: string
    createdAt: Date
    updatedAt: Date
    _count: PalletCountAggregateOutputType | null
    _avg: PalletAvgAggregateOutputType | null
    _sum: PalletSumAggregateOutputType | null
    _min: PalletMinAggregateOutputType | null
    _max: PalletMaxAggregateOutputType | null
  }

  type GetPalletGroupByPayload<T extends PalletGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PalletGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PalletGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PalletGroupByOutputType[P]>
            : GetScalarType<T[P], PalletGroupByOutputType[P]>
        }
      >
    >


  export type PalletSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    boxes?: boolean | Pallet$boxesArgs<ExtArgs>
    _count?: boolean | PalletCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pallet"]>

  export type PalletSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pallet"]>

  export type PalletSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pallet"]>

  export type PalletSelectScalar = {
    id?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PalletOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "palletNumber" | "palletLabel" | "status" | "reportId" | "createdAt" | "updatedAt", ExtArgs["result"]["pallet"]>
  export type PalletInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    boxes?: boolean | Pallet$boxesArgs<ExtArgs>
    _count?: boolean | PalletCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PalletIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
  }
  export type PalletIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
  }

  export type $PalletPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Pallet"
    objects: {
      report: Prisma.$ReportsPayload<ExtArgs>
      boxes: Prisma.$BoxPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      palletNumber: number | null
      palletLabel: string | null
      status: $Enums.PalletStatus
      reportId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["pallet"]>
    composites: {}
  }

  type PalletGetPayload<S extends boolean | null | undefined | PalletDefaultArgs> = $Result.GetResult<Prisma.$PalletPayload, S>

  type PalletCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PalletFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PalletCountAggregateInputType | true
    }

  export interface PalletDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Pallet'], meta: { name: 'Pallet' } }
    /**
     * Find zero or one Pallet that matches the filter.
     * @param {PalletFindUniqueArgs} args - Arguments to find a Pallet
     * @example
     * // Get one Pallet
     * const pallet = await prisma.pallet.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PalletFindUniqueArgs>(args: SelectSubset<T, PalletFindUniqueArgs<ExtArgs>>): Prisma__PalletClient<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Pallet that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PalletFindUniqueOrThrowArgs} args - Arguments to find a Pallet
     * @example
     * // Get one Pallet
     * const pallet = await prisma.pallet.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PalletFindUniqueOrThrowArgs>(args: SelectSubset<T, PalletFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PalletClient<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pallet that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PalletFindFirstArgs} args - Arguments to find a Pallet
     * @example
     * // Get one Pallet
     * const pallet = await prisma.pallet.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PalletFindFirstArgs>(args?: SelectSubset<T, PalletFindFirstArgs<ExtArgs>>): Prisma__PalletClient<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pallet that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PalletFindFirstOrThrowArgs} args - Arguments to find a Pallet
     * @example
     * // Get one Pallet
     * const pallet = await prisma.pallet.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PalletFindFirstOrThrowArgs>(args?: SelectSubset<T, PalletFindFirstOrThrowArgs<ExtArgs>>): Prisma__PalletClient<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Pallets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PalletFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Pallets
     * const pallets = await prisma.pallet.findMany()
     * 
     * // Get first 10 Pallets
     * const pallets = await prisma.pallet.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const palletWithIdOnly = await prisma.pallet.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PalletFindManyArgs>(args?: SelectSubset<T, PalletFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Pallet.
     * @param {PalletCreateArgs} args - Arguments to create a Pallet.
     * @example
     * // Create one Pallet
     * const Pallet = await prisma.pallet.create({
     *   data: {
     *     // ... data to create a Pallet
     *   }
     * })
     * 
     */
    create<T extends PalletCreateArgs>(args: SelectSubset<T, PalletCreateArgs<ExtArgs>>): Prisma__PalletClient<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Pallets.
     * @param {PalletCreateManyArgs} args - Arguments to create many Pallets.
     * @example
     * // Create many Pallets
     * const pallet = await prisma.pallet.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PalletCreateManyArgs>(args?: SelectSubset<T, PalletCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Pallets and returns the data saved in the database.
     * @param {PalletCreateManyAndReturnArgs} args - Arguments to create many Pallets.
     * @example
     * // Create many Pallets
     * const pallet = await prisma.pallet.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Pallets and only return the `id`
     * const palletWithIdOnly = await prisma.pallet.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PalletCreateManyAndReturnArgs>(args?: SelectSubset<T, PalletCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Pallet.
     * @param {PalletDeleteArgs} args - Arguments to delete one Pallet.
     * @example
     * // Delete one Pallet
     * const Pallet = await prisma.pallet.delete({
     *   where: {
     *     // ... filter to delete one Pallet
     *   }
     * })
     * 
     */
    delete<T extends PalletDeleteArgs>(args: SelectSubset<T, PalletDeleteArgs<ExtArgs>>): Prisma__PalletClient<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Pallet.
     * @param {PalletUpdateArgs} args - Arguments to update one Pallet.
     * @example
     * // Update one Pallet
     * const pallet = await prisma.pallet.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PalletUpdateArgs>(args: SelectSubset<T, PalletUpdateArgs<ExtArgs>>): Prisma__PalletClient<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Pallets.
     * @param {PalletDeleteManyArgs} args - Arguments to filter Pallets to delete.
     * @example
     * // Delete a few Pallets
     * const { count } = await prisma.pallet.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PalletDeleteManyArgs>(args?: SelectSubset<T, PalletDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pallets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PalletUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Pallets
     * const pallet = await prisma.pallet.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PalletUpdateManyArgs>(args: SelectSubset<T, PalletUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pallets and returns the data updated in the database.
     * @param {PalletUpdateManyAndReturnArgs} args - Arguments to update many Pallets.
     * @example
     * // Update many Pallets
     * const pallet = await prisma.pallet.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Pallets and only return the `id`
     * const palletWithIdOnly = await prisma.pallet.updateManyAndReturn({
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
    updateManyAndReturn<T extends PalletUpdateManyAndReturnArgs>(args: SelectSubset<T, PalletUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Pallet.
     * @param {PalletUpsertArgs} args - Arguments to update or create a Pallet.
     * @example
     * // Update or create a Pallet
     * const pallet = await prisma.pallet.upsert({
     *   create: {
     *     // ... data to create a Pallet
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Pallet we want to update
     *   }
     * })
     */
    upsert<T extends PalletUpsertArgs>(args: SelectSubset<T, PalletUpsertArgs<ExtArgs>>): Prisma__PalletClient<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Pallets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PalletCountArgs} args - Arguments to filter Pallets to count.
     * @example
     * // Count the number of Pallets
     * const count = await prisma.pallet.count({
     *   where: {
     *     // ... the filter for the Pallets we want to count
     *   }
     * })
    **/
    count<T extends PalletCountArgs>(
      args?: Subset<T, PalletCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PalletCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Pallet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PalletAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PalletAggregateArgs>(args: Subset<T, PalletAggregateArgs>): Prisma.PrismaPromise<GetPalletAggregateType<T>>

    /**
     * Group by Pallet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PalletGroupByArgs} args - Group by arguments.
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
      T extends PalletGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PalletGroupByArgs['orderBy'] }
        : { orderBy?: PalletGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PalletGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPalletGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Pallet model
   */
  readonly fields: PalletFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Pallet.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PalletClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    report<T extends ReportsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ReportsDefaultArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    boxes<T extends Pallet$boxesArgs<ExtArgs> = {}>(args?: Subset<T, Pallet$boxesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Pallet model
   */
  interface PalletFieldRefs {
    readonly id: FieldRef<"Pallet", 'String'>
    readonly palletNumber: FieldRef<"Pallet", 'Int'>
    readonly palletLabel: FieldRef<"Pallet", 'String'>
    readonly status: FieldRef<"Pallet", 'PalletStatus'>
    readonly reportId: FieldRef<"Pallet", 'String'>
    readonly createdAt: FieldRef<"Pallet", 'DateTime'>
    readonly updatedAt: FieldRef<"Pallet", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Pallet findUnique
   */
  export type PalletFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    /**
     * Filter, which Pallet to fetch.
     */
    where: PalletWhereUniqueInput
  }

  /**
   * Pallet findUniqueOrThrow
   */
  export type PalletFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    /**
     * Filter, which Pallet to fetch.
     */
    where: PalletWhereUniqueInput
  }

  /**
   * Pallet findFirst
   */
  export type PalletFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    /**
     * Filter, which Pallet to fetch.
     */
    where?: PalletWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pallets to fetch.
     */
    orderBy?: PalletOrderByWithRelationInput | PalletOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pallets.
     */
    cursor?: PalletWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pallets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pallets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pallets.
     */
    distinct?: PalletScalarFieldEnum | PalletScalarFieldEnum[]
  }

  /**
   * Pallet findFirstOrThrow
   */
  export type PalletFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    /**
     * Filter, which Pallet to fetch.
     */
    where?: PalletWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pallets to fetch.
     */
    orderBy?: PalletOrderByWithRelationInput | PalletOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pallets.
     */
    cursor?: PalletWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pallets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pallets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pallets.
     */
    distinct?: PalletScalarFieldEnum | PalletScalarFieldEnum[]
  }

  /**
   * Pallet findMany
   */
  export type PalletFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    /**
     * Filter, which Pallets to fetch.
     */
    where?: PalletWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pallets to fetch.
     */
    orderBy?: PalletOrderByWithRelationInput | PalletOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Pallets.
     */
    cursor?: PalletWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pallets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pallets.
     */
    skip?: number
    distinct?: PalletScalarFieldEnum | PalletScalarFieldEnum[]
  }

  /**
   * Pallet create
   */
  export type PalletCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    /**
     * The data needed to create a Pallet.
     */
    data: XOR<PalletCreateInput, PalletUncheckedCreateInput>
  }

  /**
   * Pallet createMany
   */
  export type PalletCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Pallets.
     */
    data: PalletCreateManyInput | PalletCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Pallet createManyAndReturn
   */
  export type PalletCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * The data used to create many Pallets.
     */
    data: PalletCreateManyInput | PalletCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Pallet update
   */
  export type PalletUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    /**
     * The data needed to update a Pallet.
     */
    data: XOR<PalletUpdateInput, PalletUncheckedUpdateInput>
    /**
     * Choose, which Pallet to update.
     */
    where: PalletWhereUniqueInput
  }

  /**
   * Pallet updateMany
   */
  export type PalletUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Pallets.
     */
    data: XOR<PalletUpdateManyMutationInput, PalletUncheckedUpdateManyInput>
    /**
     * Filter which Pallets to update
     */
    where?: PalletWhereInput
    /**
     * Limit how many Pallets to update.
     */
    limit?: number
  }

  /**
   * Pallet updateManyAndReturn
   */
  export type PalletUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * The data used to update Pallets.
     */
    data: XOR<PalletUpdateManyMutationInput, PalletUncheckedUpdateManyInput>
    /**
     * Filter which Pallets to update
     */
    where?: PalletWhereInput
    /**
     * Limit how many Pallets to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Pallet upsert
   */
  export type PalletUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    /**
     * The filter to search for the Pallet to update in case it exists.
     */
    where: PalletWhereUniqueInput
    /**
     * In case the Pallet found by the `where` argument doesn't exist, create a new Pallet with this data.
     */
    create: XOR<PalletCreateInput, PalletUncheckedCreateInput>
    /**
     * In case the Pallet was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PalletUpdateInput, PalletUncheckedUpdateInput>
  }

  /**
   * Pallet delete
   */
  export type PalletDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    /**
     * Filter which Pallet to delete.
     */
    where: PalletWhereUniqueInput
  }

  /**
   * Pallet deleteMany
   */
  export type PalletDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pallets to delete
     */
    where?: PalletWhereInput
    /**
     * Limit how many Pallets to delete.
     */
    limit?: number
  }

  /**
   * Pallet.boxes
   */
  export type Pallet$boxesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    where?: BoxWhereInput
    orderBy?: BoxOrderByWithRelationInput | BoxOrderByWithRelationInput[]
    cursor?: BoxWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BoxScalarFieldEnum | BoxScalarFieldEnum[]
  }

  /**
   * Pallet without action
   */
  export type PalletDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
  }


  /**
   * Model Box
   */

  export type AggregateBox = {
    _count: BoxCountAggregateOutputType | null
    _avg: BoxAvgAggregateOutputType | null
    _sum: BoxSumAggregateOutputType | null
    _min: BoxMinAggregateOutputType | null
    _max: BoxMaxAggregateOutputType | null
  }

  export type BoxAvgAggregateOutputType = {
    boxNumber: number | null
  }

  export type BoxSumAggregateOutputType = {
    boxNumber: number | null
  }

  export type BoxMinAggregateOutputType = {
    id: string | null
    boxNumber: number | null
    boxLabel: string | null
    status: $Enums.BoxStatus | null
    reportId: string | null
    palletId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BoxMaxAggregateOutputType = {
    id: string | null
    boxNumber: number | null
    boxLabel: string | null
    status: $Enums.BoxStatus | null
    reportId: string | null
    palletId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BoxCountAggregateOutputType = {
    id: number
    boxNumber: number
    boxLabel: number
    status: number
    reportId: number
    palletId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type BoxAvgAggregateInputType = {
    boxNumber?: true
  }

  export type BoxSumAggregateInputType = {
    boxNumber?: true
  }

  export type BoxMinAggregateInputType = {
    id?: true
    boxNumber?: true
    boxLabel?: true
    status?: true
    reportId?: true
    palletId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BoxMaxAggregateInputType = {
    id?: true
    boxNumber?: true
    boxLabel?: true
    status?: true
    reportId?: true
    palletId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BoxCountAggregateInputType = {
    id?: true
    boxNumber?: true
    boxLabel?: true
    status?: true
    reportId?: true
    palletId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type BoxAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Box to aggregate.
     */
    where?: BoxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Boxes to fetch.
     */
    orderBy?: BoxOrderByWithRelationInput | BoxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BoxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Boxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Boxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Boxes
    **/
    _count?: true | BoxCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BoxAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BoxSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BoxMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BoxMaxAggregateInputType
  }

  export type GetBoxAggregateType<T extends BoxAggregateArgs> = {
        [P in keyof T & keyof AggregateBox]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBox[P]>
      : GetScalarType<T[P], AggregateBox[P]>
  }




  export type BoxGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BoxWhereInput
    orderBy?: BoxOrderByWithAggregationInput | BoxOrderByWithAggregationInput[]
    by: BoxScalarFieldEnum[] | BoxScalarFieldEnum
    having?: BoxScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BoxCountAggregateInputType | true
    _avg?: BoxAvgAggregateInputType
    _sum?: BoxSumAggregateInputType
    _min?: BoxMinAggregateInputType
    _max?: BoxMaxAggregateInputType
  }

  export type BoxGroupByOutputType = {
    id: string
    boxNumber: number | null
    boxLabel: string | null
    status: $Enums.BoxStatus
    reportId: string
    palletId: string | null
    createdAt: Date
    updatedAt: Date
    _count: BoxCountAggregateOutputType | null
    _avg: BoxAvgAggregateOutputType | null
    _sum: BoxSumAggregateOutputType | null
    _min: BoxMinAggregateOutputType | null
    _max: BoxMaxAggregateOutputType | null
  }

  type GetBoxGroupByPayload<T extends BoxGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BoxGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BoxGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BoxGroupByOutputType[P]>
            : GetScalarType<T[P], BoxGroupByOutputType[P]>
        }
      >
    >


  export type BoxSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    status?: boolean
    reportId?: boolean
    palletId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    pallet?: boolean | Box$palletArgs<ExtArgs>
    codes?: boolean | Box$codesArgs<ExtArgs>
    _count?: boolean | BoxCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["box"]>

  export type BoxSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    status?: boolean
    reportId?: boolean
    palletId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    pallet?: boolean | Box$palletArgs<ExtArgs>
  }, ExtArgs["result"]["box"]>

  export type BoxSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    status?: boolean
    reportId?: boolean
    palletId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    pallet?: boolean | Box$palletArgs<ExtArgs>
  }, ExtArgs["result"]["box"]>

  export type BoxSelectScalar = {
    id?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    status?: boolean
    reportId?: boolean
    palletId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type BoxOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "boxNumber" | "boxLabel" | "status" | "reportId" | "palletId" | "createdAt" | "updatedAt", ExtArgs["result"]["box"]>
  export type BoxInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    pallet?: boolean | Box$palletArgs<ExtArgs>
    codes?: boolean | Box$codesArgs<ExtArgs>
    _count?: boolean | BoxCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BoxIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    pallet?: boolean | Box$palletArgs<ExtArgs>
  }
  export type BoxIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    pallet?: boolean | Box$palletArgs<ExtArgs>
  }

  export type $BoxPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Box"
    objects: {
      report: Prisma.$ReportsPayload<ExtArgs>
      pallet: Prisma.$PalletPayload<ExtArgs> | null
      codes: Prisma.$CodesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      boxNumber: number | null
      boxLabel: string | null
      status: $Enums.BoxStatus
      reportId: string
      palletId: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["box"]>
    composites: {}
  }

  type BoxGetPayload<S extends boolean | null | undefined | BoxDefaultArgs> = $Result.GetResult<Prisma.$BoxPayload, S>

  type BoxCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BoxFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BoxCountAggregateInputType | true
    }

  export interface BoxDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Box'], meta: { name: 'Box' } }
    /**
     * Find zero or one Box that matches the filter.
     * @param {BoxFindUniqueArgs} args - Arguments to find a Box
     * @example
     * // Get one Box
     * const box = await prisma.box.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BoxFindUniqueArgs>(args: SelectSubset<T, BoxFindUniqueArgs<ExtArgs>>): Prisma__BoxClient<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Box that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BoxFindUniqueOrThrowArgs} args - Arguments to find a Box
     * @example
     * // Get one Box
     * const box = await prisma.box.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BoxFindUniqueOrThrowArgs>(args: SelectSubset<T, BoxFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BoxClient<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Box that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoxFindFirstArgs} args - Arguments to find a Box
     * @example
     * // Get one Box
     * const box = await prisma.box.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BoxFindFirstArgs>(args?: SelectSubset<T, BoxFindFirstArgs<ExtArgs>>): Prisma__BoxClient<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Box that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoxFindFirstOrThrowArgs} args - Arguments to find a Box
     * @example
     * // Get one Box
     * const box = await prisma.box.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BoxFindFirstOrThrowArgs>(args?: SelectSubset<T, BoxFindFirstOrThrowArgs<ExtArgs>>): Prisma__BoxClient<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Boxes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoxFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Boxes
     * const boxes = await prisma.box.findMany()
     * 
     * // Get first 10 Boxes
     * const boxes = await prisma.box.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const boxWithIdOnly = await prisma.box.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BoxFindManyArgs>(args?: SelectSubset<T, BoxFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Box.
     * @param {BoxCreateArgs} args - Arguments to create a Box.
     * @example
     * // Create one Box
     * const Box = await prisma.box.create({
     *   data: {
     *     // ... data to create a Box
     *   }
     * })
     * 
     */
    create<T extends BoxCreateArgs>(args: SelectSubset<T, BoxCreateArgs<ExtArgs>>): Prisma__BoxClient<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Boxes.
     * @param {BoxCreateManyArgs} args - Arguments to create many Boxes.
     * @example
     * // Create many Boxes
     * const box = await prisma.box.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BoxCreateManyArgs>(args?: SelectSubset<T, BoxCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Boxes and returns the data saved in the database.
     * @param {BoxCreateManyAndReturnArgs} args - Arguments to create many Boxes.
     * @example
     * // Create many Boxes
     * const box = await prisma.box.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Boxes and only return the `id`
     * const boxWithIdOnly = await prisma.box.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BoxCreateManyAndReturnArgs>(args?: SelectSubset<T, BoxCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Box.
     * @param {BoxDeleteArgs} args - Arguments to delete one Box.
     * @example
     * // Delete one Box
     * const Box = await prisma.box.delete({
     *   where: {
     *     // ... filter to delete one Box
     *   }
     * })
     * 
     */
    delete<T extends BoxDeleteArgs>(args: SelectSubset<T, BoxDeleteArgs<ExtArgs>>): Prisma__BoxClient<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Box.
     * @param {BoxUpdateArgs} args - Arguments to update one Box.
     * @example
     * // Update one Box
     * const box = await prisma.box.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BoxUpdateArgs>(args: SelectSubset<T, BoxUpdateArgs<ExtArgs>>): Prisma__BoxClient<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Boxes.
     * @param {BoxDeleteManyArgs} args - Arguments to filter Boxes to delete.
     * @example
     * // Delete a few Boxes
     * const { count } = await prisma.box.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BoxDeleteManyArgs>(args?: SelectSubset<T, BoxDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Boxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoxUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Boxes
     * const box = await prisma.box.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BoxUpdateManyArgs>(args: SelectSubset<T, BoxUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Boxes and returns the data updated in the database.
     * @param {BoxUpdateManyAndReturnArgs} args - Arguments to update many Boxes.
     * @example
     * // Update many Boxes
     * const box = await prisma.box.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Boxes and only return the `id`
     * const boxWithIdOnly = await prisma.box.updateManyAndReturn({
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
    updateManyAndReturn<T extends BoxUpdateManyAndReturnArgs>(args: SelectSubset<T, BoxUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Box.
     * @param {BoxUpsertArgs} args - Arguments to update or create a Box.
     * @example
     * // Update or create a Box
     * const box = await prisma.box.upsert({
     *   create: {
     *     // ... data to create a Box
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Box we want to update
     *   }
     * })
     */
    upsert<T extends BoxUpsertArgs>(args: SelectSubset<T, BoxUpsertArgs<ExtArgs>>): Prisma__BoxClient<$Result.GetResult<Prisma.$BoxPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Boxes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoxCountArgs} args - Arguments to filter Boxes to count.
     * @example
     * // Count the number of Boxes
     * const count = await prisma.box.count({
     *   where: {
     *     // ... the filter for the Boxes we want to count
     *   }
     * })
    **/
    count<T extends BoxCountArgs>(
      args?: Subset<T, BoxCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BoxCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Box.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoxAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BoxAggregateArgs>(args: Subset<T, BoxAggregateArgs>): Prisma.PrismaPromise<GetBoxAggregateType<T>>

    /**
     * Group by Box.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BoxGroupByArgs} args - Group by arguments.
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
      T extends BoxGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BoxGroupByArgs['orderBy'] }
        : { orderBy?: BoxGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BoxGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBoxGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Box model
   */
  readonly fields: BoxFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Box.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BoxClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    report<T extends ReportsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ReportsDefaultArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    pallet<T extends Box$palletArgs<ExtArgs> = {}>(args?: Subset<T, Box$palletArgs<ExtArgs>>): Prisma__PalletClient<$Result.GetResult<Prisma.$PalletPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    codes<T extends Box$codesArgs<ExtArgs> = {}>(args?: Subset<T, Box$codesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Box model
   */
  interface BoxFieldRefs {
    readonly id: FieldRef<"Box", 'String'>
    readonly boxNumber: FieldRef<"Box", 'Int'>
    readonly boxLabel: FieldRef<"Box", 'String'>
    readonly status: FieldRef<"Box", 'BoxStatus'>
    readonly reportId: FieldRef<"Box", 'String'>
    readonly palletId: FieldRef<"Box", 'String'>
    readonly createdAt: FieldRef<"Box", 'DateTime'>
    readonly updatedAt: FieldRef<"Box", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Box findUnique
   */
  export type BoxFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    /**
     * Filter, which Box to fetch.
     */
    where: BoxWhereUniqueInput
  }

  /**
   * Box findUniqueOrThrow
   */
  export type BoxFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    /**
     * Filter, which Box to fetch.
     */
    where: BoxWhereUniqueInput
  }

  /**
   * Box findFirst
   */
  export type BoxFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    /**
     * Filter, which Box to fetch.
     */
    where?: BoxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Boxes to fetch.
     */
    orderBy?: BoxOrderByWithRelationInput | BoxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Boxes.
     */
    cursor?: BoxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Boxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Boxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Boxes.
     */
    distinct?: BoxScalarFieldEnum | BoxScalarFieldEnum[]
  }

  /**
   * Box findFirstOrThrow
   */
  export type BoxFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    /**
     * Filter, which Box to fetch.
     */
    where?: BoxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Boxes to fetch.
     */
    orderBy?: BoxOrderByWithRelationInput | BoxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Boxes.
     */
    cursor?: BoxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Boxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Boxes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Boxes.
     */
    distinct?: BoxScalarFieldEnum | BoxScalarFieldEnum[]
  }

  /**
   * Box findMany
   */
  export type BoxFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    /**
     * Filter, which Boxes to fetch.
     */
    where?: BoxWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Boxes to fetch.
     */
    orderBy?: BoxOrderByWithRelationInput | BoxOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Boxes.
     */
    cursor?: BoxWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Boxes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Boxes.
     */
    skip?: number
    distinct?: BoxScalarFieldEnum | BoxScalarFieldEnum[]
  }

  /**
   * Box create
   */
  export type BoxCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    /**
     * The data needed to create a Box.
     */
    data: XOR<BoxCreateInput, BoxUncheckedCreateInput>
  }

  /**
   * Box createMany
   */
  export type BoxCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Boxes.
     */
    data: BoxCreateManyInput | BoxCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Box createManyAndReturn
   */
  export type BoxCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * The data used to create many Boxes.
     */
    data: BoxCreateManyInput | BoxCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Box update
   */
  export type BoxUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    /**
     * The data needed to update a Box.
     */
    data: XOR<BoxUpdateInput, BoxUncheckedUpdateInput>
    /**
     * Choose, which Box to update.
     */
    where: BoxWhereUniqueInput
  }

  /**
   * Box updateMany
   */
  export type BoxUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Boxes.
     */
    data: XOR<BoxUpdateManyMutationInput, BoxUncheckedUpdateManyInput>
    /**
     * Filter which Boxes to update
     */
    where?: BoxWhereInput
    /**
     * Limit how many Boxes to update.
     */
    limit?: number
  }

  /**
   * Box updateManyAndReturn
   */
  export type BoxUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * The data used to update Boxes.
     */
    data: XOR<BoxUpdateManyMutationInput, BoxUncheckedUpdateManyInput>
    /**
     * Filter which Boxes to update
     */
    where?: BoxWhereInput
    /**
     * Limit how many Boxes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Box upsert
   */
  export type BoxUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    /**
     * The filter to search for the Box to update in case it exists.
     */
    where: BoxWhereUniqueInput
    /**
     * In case the Box found by the `where` argument doesn't exist, create a new Box with this data.
     */
    create: XOR<BoxCreateInput, BoxUncheckedCreateInput>
    /**
     * In case the Box was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BoxUpdateInput, BoxUncheckedUpdateInput>
  }

  /**
   * Box delete
   */
  export type BoxDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
    /**
     * Filter which Box to delete.
     */
    where: BoxWhereUniqueInput
  }

  /**
   * Box deleteMany
   */
  export type BoxDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Boxes to delete
     */
    where?: BoxWhereInput
    /**
     * Limit how many Boxes to delete.
     */
    limit?: number
  }

  /**
   * Box.pallet
   */
  export type Box$palletArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pallet
     */
    select?: PalletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pallet
     */
    omit?: PalletOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PalletInclude<ExtArgs> | null
    where?: PalletWhereInput
  }

  /**
   * Box.codes
   */
  export type Box$codesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    where?: CodesWhereInput
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    cursor?: CodesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CodesScalarFieldEnum | CodesScalarFieldEnum[]
  }

  /**
   * Box without action
   */
  export type BoxDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Box
     */
    select?: BoxSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Box
     */
    omit?: BoxOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BoxInclude<ExtArgs> | null
  }


  /**
   * Model Contractor
   */

  export type AggregateContractor = {
    _count: ContractorCountAggregateOutputType | null
    _min: ContractorMinAggregateOutputType | null
    _max: ContractorMaxAggregateOutputType | null
  }

  export type ContractorMinAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    exportFormat: string | null
    barcodeType: string | null
    fileNameFormat: string | null
    lineNumber: string | null
    contractorEgaisId: string | null
    shipperEgaisId: string | null
    shipperName: string | null
    recipientEgaisId: string | null
    recipientName: string | null
    ssccExtension: string | null
    gs1Code: string | null
    additionalInfo: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContractorMaxAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    exportFormat: string | null
    barcodeType: string | null
    fileNameFormat: string | null
    lineNumber: string | null
    contractorEgaisId: string | null
    shipperEgaisId: string | null
    shipperName: string | null
    recipientEgaisId: string | null
    recipientName: string | null
    ssccExtension: string | null
    gs1Code: string | null
    additionalInfo: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContractorCountAggregateOutputType = {
    id: number
    code: number
    name: number
    exportFormat: number
    barcodeType: number
    fileNameFormat: number
    lineNumber: number
    contractorEgaisId: number
    shipperEgaisId: number
    shipperName: number
    recipientEgaisId: number
    recipientName: number
    ssccExtension: number
    gs1Code: number
    additionalInfo: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ContractorMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    exportFormat?: true
    barcodeType?: true
    fileNameFormat?: true
    lineNumber?: true
    contractorEgaisId?: true
    shipperEgaisId?: true
    shipperName?: true
    recipientEgaisId?: true
    recipientName?: true
    ssccExtension?: true
    gs1Code?: true
    additionalInfo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContractorMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    exportFormat?: true
    barcodeType?: true
    fileNameFormat?: true
    lineNumber?: true
    contractorEgaisId?: true
    shipperEgaisId?: true
    shipperName?: true
    recipientEgaisId?: true
    recipientName?: true
    ssccExtension?: true
    gs1Code?: true
    additionalInfo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContractorCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    exportFormat?: true
    barcodeType?: true
    fileNameFormat?: true
    lineNumber?: true
    contractorEgaisId?: true
    shipperEgaisId?: true
    shipperName?: true
    recipientEgaisId?: true
    recipientName?: true
    ssccExtension?: true
    gs1Code?: true
    additionalInfo?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ContractorAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contractor to aggregate.
     */
    where?: ContractorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contractors to fetch.
     */
    orderBy?: ContractorOrderByWithRelationInput | ContractorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ContractorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contractors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contractors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Contractors
    **/
    _count?: true | ContractorCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ContractorMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ContractorMaxAggregateInputType
  }

  export type GetContractorAggregateType<T extends ContractorAggregateArgs> = {
        [P in keyof T & keyof AggregateContractor]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateContractor[P]>
      : GetScalarType<T[P], AggregateContractor[P]>
  }




  export type ContractorGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContractorWhereInput
    orderBy?: ContractorOrderByWithAggregationInput | ContractorOrderByWithAggregationInput[]
    by: ContractorScalarFieldEnum[] | ContractorScalarFieldEnum
    having?: ContractorScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ContractorCountAggregateInputType | true
    _min?: ContractorMinAggregateInputType
    _max?: ContractorMaxAggregateInputType
  }

  export type ContractorGroupByOutputType = {
    id: string
    code: string | null
    name: string | null
    exportFormat: string | null
    barcodeType: string | null
    fileNameFormat: string | null
    lineNumber: string | null
    contractorEgaisId: string | null
    shipperEgaisId: string | null
    shipperName: string | null
    recipientEgaisId: string | null
    recipientName: string | null
    ssccExtension: string | null
    gs1Code: string | null
    additionalInfo: string | null
    createdAt: Date
    updatedAt: Date
    _count: ContractorCountAggregateOutputType | null
    _min: ContractorMinAggregateOutputType | null
    _max: ContractorMaxAggregateOutputType | null
  }

  type GetContractorGroupByPayload<T extends ContractorGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ContractorGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ContractorGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ContractorGroupByOutputType[P]>
            : GetScalarType<T[P], ContractorGroupByOutputType[P]>
        }
      >
    >


  export type ContractorSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    exportFormat?: boolean
    barcodeType?: boolean
    fileNameFormat?: boolean
    lineNumber?: boolean
    contractorEgaisId?: boolean
    shipperEgaisId?: boolean
    shipperName?: boolean
    recipientEgaisId?: boolean
    recipientName?: boolean
    ssccExtension?: boolean
    gs1Code?: boolean
    additionalInfo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    nomenclatures?: boolean | Contractor$nomenclaturesArgs<ExtArgs>
    _count?: boolean | ContractorCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contractor"]>

  export type ContractorSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    exportFormat?: boolean
    barcodeType?: boolean
    fileNameFormat?: boolean
    lineNumber?: boolean
    contractorEgaisId?: boolean
    shipperEgaisId?: boolean
    shipperName?: boolean
    recipientEgaisId?: boolean
    recipientName?: boolean
    ssccExtension?: boolean
    gs1Code?: boolean
    additionalInfo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["contractor"]>

  export type ContractorSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    exportFormat?: boolean
    barcodeType?: boolean
    fileNameFormat?: boolean
    lineNumber?: boolean
    contractorEgaisId?: boolean
    shipperEgaisId?: boolean
    shipperName?: boolean
    recipientEgaisId?: boolean
    recipientName?: boolean
    ssccExtension?: boolean
    gs1Code?: boolean
    additionalInfo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["contractor"]>

  export type ContractorSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    exportFormat?: boolean
    barcodeType?: boolean
    fileNameFormat?: boolean
    lineNumber?: boolean
    contractorEgaisId?: boolean
    shipperEgaisId?: boolean
    shipperName?: boolean
    recipientEgaisId?: boolean
    recipientName?: boolean
    ssccExtension?: boolean
    gs1Code?: boolean
    additionalInfo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ContractorOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "exportFormat" | "barcodeType" | "fileNameFormat" | "lineNumber" | "contractorEgaisId" | "shipperEgaisId" | "shipperName" | "recipientEgaisId" | "recipientName" | "ssccExtension" | "gs1Code" | "additionalInfo" | "createdAt" | "updatedAt", ExtArgs["result"]["contractor"]>
  export type ContractorInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    nomenclatures?: boolean | Contractor$nomenclaturesArgs<ExtArgs>
    _count?: boolean | ContractorCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ContractorIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ContractorIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ContractorPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Contractor"
    objects: {
      nomenclatures: Prisma.$NomenclaturePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string | null
      name: string | null
      exportFormat: string | null
      barcodeType: string | null
      fileNameFormat: string | null
      lineNumber: string | null
      contractorEgaisId: string | null
      shipperEgaisId: string | null
      shipperName: string | null
      recipientEgaisId: string | null
      recipientName: string | null
      ssccExtension: string | null
      gs1Code: string | null
      additionalInfo: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["contractor"]>
    composites: {}
  }

  type ContractorGetPayload<S extends boolean | null | undefined | ContractorDefaultArgs> = $Result.GetResult<Prisma.$ContractorPayload, S>

  type ContractorCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ContractorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ContractorCountAggregateInputType | true
    }

  export interface ContractorDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Contractor'], meta: { name: 'Contractor' } }
    /**
     * Find zero or one Contractor that matches the filter.
     * @param {ContractorFindUniqueArgs} args - Arguments to find a Contractor
     * @example
     * // Get one Contractor
     * const contractor = await prisma.contractor.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContractorFindUniqueArgs>(args: SelectSubset<T, ContractorFindUniqueArgs<ExtArgs>>): Prisma__ContractorClient<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Contractor that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ContractorFindUniqueOrThrowArgs} args - Arguments to find a Contractor
     * @example
     * // Get one Contractor
     * const contractor = await prisma.contractor.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContractorFindUniqueOrThrowArgs>(args: SelectSubset<T, ContractorFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ContractorClient<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Contractor that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractorFindFirstArgs} args - Arguments to find a Contractor
     * @example
     * // Get one Contractor
     * const contractor = await prisma.contractor.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContractorFindFirstArgs>(args?: SelectSubset<T, ContractorFindFirstArgs<ExtArgs>>): Prisma__ContractorClient<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Contractor that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractorFindFirstOrThrowArgs} args - Arguments to find a Contractor
     * @example
     * // Get one Contractor
     * const contractor = await prisma.contractor.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContractorFindFirstOrThrowArgs>(args?: SelectSubset<T, ContractorFindFirstOrThrowArgs<ExtArgs>>): Prisma__ContractorClient<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Contractors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Contractors
     * const contractors = await prisma.contractor.findMany()
     * 
     * // Get first 10 Contractors
     * const contractors = await prisma.contractor.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const contractorWithIdOnly = await prisma.contractor.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ContractorFindManyArgs>(args?: SelectSubset<T, ContractorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Contractor.
     * @param {ContractorCreateArgs} args - Arguments to create a Contractor.
     * @example
     * // Create one Contractor
     * const Contractor = await prisma.contractor.create({
     *   data: {
     *     // ... data to create a Contractor
     *   }
     * })
     * 
     */
    create<T extends ContractorCreateArgs>(args: SelectSubset<T, ContractorCreateArgs<ExtArgs>>): Prisma__ContractorClient<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Contractors.
     * @param {ContractorCreateManyArgs} args - Arguments to create many Contractors.
     * @example
     * // Create many Contractors
     * const contractor = await prisma.contractor.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ContractorCreateManyArgs>(args?: SelectSubset<T, ContractorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Contractors and returns the data saved in the database.
     * @param {ContractorCreateManyAndReturnArgs} args - Arguments to create many Contractors.
     * @example
     * // Create many Contractors
     * const contractor = await prisma.contractor.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Contractors and only return the `id`
     * const contractorWithIdOnly = await prisma.contractor.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ContractorCreateManyAndReturnArgs>(args?: SelectSubset<T, ContractorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Contractor.
     * @param {ContractorDeleteArgs} args - Arguments to delete one Contractor.
     * @example
     * // Delete one Contractor
     * const Contractor = await prisma.contractor.delete({
     *   where: {
     *     // ... filter to delete one Contractor
     *   }
     * })
     * 
     */
    delete<T extends ContractorDeleteArgs>(args: SelectSubset<T, ContractorDeleteArgs<ExtArgs>>): Prisma__ContractorClient<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Contractor.
     * @param {ContractorUpdateArgs} args - Arguments to update one Contractor.
     * @example
     * // Update one Contractor
     * const contractor = await prisma.contractor.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ContractorUpdateArgs>(args: SelectSubset<T, ContractorUpdateArgs<ExtArgs>>): Prisma__ContractorClient<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Contractors.
     * @param {ContractorDeleteManyArgs} args - Arguments to filter Contractors to delete.
     * @example
     * // Delete a few Contractors
     * const { count } = await prisma.contractor.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ContractorDeleteManyArgs>(args?: SelectSubset<T, ContractorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Contractors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Contractors
     * const contractor = await prisma.contractor.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ContractorUpdateManyArgs>(args: SelectSubset<T, ContractorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Contractors and returns the data updated in the database.
     * @param {ContractorUpdateManyAndReturnArgs} args - Arguments to update many Contractors.
     * @example
     * // Update many Contractors
     * const contractor = await prisma.contractor.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Contractors and only return the `id`
     * const contractorWithIdOnly = await prisma.contractor.updateManyAndReturn({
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
    updateManyAndReturn<T extends ContractorUpdateManyAndReturnArgs>(args: SelectSubset<T, ContractorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Contractor.
     * @param {ContractorUpsertArgs} args - Arguments to update or create a Contractor.
     * @example
     * // Update or create a Contractor
     * const contractor = await prisma.contractor.upsert({
     *   create: {
     *     // ... data to create a Contractor
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Contractor we want to update
     *   }
     * })
     */
    upsert<T extends ContractorUpsertArgs>(args: SelectSubset<T, ContractorUpsertArgs<ExtArgs>>): Prisma__ContractorClient<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Contractors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractorCountArgs} args - Arguments to filter Contractors to count.
     * @example
     * // Count the number of Contractors
     * const count = await prisma.contractor.count({
     *   where: {
     *     // ... the filter for the Contractors we want to count
     *   }
     * })
    **/
    count<T extends ContractorCountArgs>(
      args?: Subset<T, ContractorCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ContractorCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Contractor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ContractorAggregateArgs>(args: Subset<T, ContractorAggregateArgs>): Prisma.PrismaPromise<GetContractorAggregateType<T>>

    /**
     * Group by Contractor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractorGroupByArgs} args - Group by arguments.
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
      T extends ContractorGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ContractorGroupByArgs['orderBy'] }
        : { orderBy?: ContractorGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ContractorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContractorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Contractor model
   */
  readonly fields: ContractorFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Contractor.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ContractorClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    nomenclatures<T extends Contractor$nomenclaturesArgs<ExtArgs> = {}>(args?: Subset<T, Contractor$nomenclaturesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Contractor model
   */
  interface ContractorFieldRefs {
    readonly id: FieldRef<"Contractor", 'String'>
    readonly code: FieldRef<"Contractor", 'String'>
    readonly name: FieldRef<"Contractor", 'String'>
    readonly exportFormat: FieldRef<"Contractor", 'String'>
    readonly barcodeType: FieldRef<"Contractor", 'String'>
    readonly fileNameFormat: FieldRef<"Contractor", 'String'>
    readonly lineNumber: FieldRef<"Contractor", 'String'>
    readonly contractorEgaisId: FieldRef<"Contractor", 'String'>
    readonly shipperEgaisId: FieldRef<"Contractor", 'String'>
    readonly shipperName: FieldRef<"Contractor", 'String'>
    readonly recipientEgaisId: FieldRef<"Contractor", 'String'>
    readonly recipientName: FieldRef<"Contractor", 'String'>
    readonly ssccExtension: FieldRef<"Contractor", 'String'>
    readonly gs1Code: FieldRef<"Contractor", 'String'>
    readonly additionalInfo: FieldRef<"Contractor", 'String'>
    readonly createdAt: FieldRef<"Contractor", 'DateTime'>
    readonly updatedAt: FieldRef<"Contractor", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Contractor findUnique
   */
  export type ContractorFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    /**
     * Filter, which Contractor to fetch.
     */
    where: ContractorWhereUniqueInput
  }

  /**
   * Contractor findUniqueOrThrow
   */
  export type ContractorFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    /**
     * Filter, which Contractor to fetch.
     */
    where: ContractorWhereUniqueInput
  }

  /**
   * Contractor findFirst
   */
  export type ContractorFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    /**
     * Filter, which Contractor to fetch.
     */
    where?: ContractorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contractors to fetch.
     */
    orderBy?: ContractorOrderByWithRelationInput | ContractorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contractors.
     */
    cursor?: ContractorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contractors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contractors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contractors.
     */
    distinct?: ContractorScalarFieldEnum | ContractorScalarFieldEnum[]
  }

  /**
   * Contractor findFirstOrThrow
   */
  export type ContractorFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    /**
     * Filter, which Contractor to fetch.
     */
    where?: ContractorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contractors to fetch.
     */
    orderBy?: ContractorOrderByWithRelationInput | ContractorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contractors.
     */
    cursor?: ContractorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contractors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contractors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contractors.
     */
    distinct?: ContractorScalarFieldEnum | ContractorScalarFieldEnum[]
  }

  /**
   * Contractor findMany
   */
  export type ContractorFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    /**
     * Filter, which Contractors to fetch.
     */
    where?: ContractorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contractors to fetch.
     */
    orderBy?: ContractorOrderByWithRelationInput | ContractorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Contractors.
     */
    cursor?: ContractorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contractors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contractors.
     */
    skip?: number
    distinct?: ContractorScalarFieldEnum | ContractorScalarFieldEnum[]
  }

  /**
   * Contractor create
   */
  export type ContractorCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    /**
     * The data needed to create a Contractor.
     */
    data: XOR<ContractorCreateInput, ContractorUncheckedCreateInput>
  }

  /**
   * Contractor createMany
   */
  export type ContractorCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Contractors.
     */
    data: ContractorCreateManyInput | ContractorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Contractor createManyAndReturn
   */
  export type ContractorCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * The data used to create many Contractors.
     */
    data: ContractorCreateManyInput | ContractorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Contractor update
   */
  export type ContractorUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    /**
     * The data needed to update a Contractor.
     */
    data: XOR<ContractorUpdateInput, ContractorUncheckedUpdateInput>
    /**
     * Choose, which Contractor to update.
     */
    where: ContractorWhereUniqueInput
  }

  /**
   * Contractor updateMany
   */
  export type ContractorUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Contractors.
     */
    data: XOR<ContractorUpdateManyMutationInput, ContractorUncheckedUpdateManyInput>
    /**
     * Filter which Contractors to update
     */
    where?: ContractorWhereInput
    /**
     * Limit how many Contractors to update.
     */
    limit?: number
  }

  /**
   * Contractor updateManyAndReturn
   */
  export type ContractorUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * The data used to update Contractors.
     */
    data: XOR<ContractorUpdateManyMutationInput, ContractorUncheckedUpdateManyInput>
    /**
     * Filter which Contractors to update
     */
    where?: ContractorWhereInput
    /**
     * Limit how many Contractors to update.
     */
    limit?: number
  }

  /**
   * Contractor upsert
   */
  export type ContractorUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    /**
     * The filter to search for the Contractor to update in case it exists.
     */
    where: ContractorWhereUniqueInput
    /**
     * In case the Contractor found by the `where` argument doesn't exist, create a new Contractor with this data.
     */
    create: XOR<ContractorCreateInput, ContractorUncheckedCreateInput>
    /**
     * In case the Contractor was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ContractorUpdateInput, ContractorUncheckedUpdateInput>
  }

  /**
   * Contractor delete
   */
  export type ContractorDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    /**
     * Filter which Contractor to delete.
     */
    where: ContractorWhereUniqueInput
  }

  /**
   * Contractor deleteMany
   */
  export type ContractorDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contractors to delete
     */
    where?: ContractorWhereInput
    /**
     * Limit how many Contractors to delete.
     */
    limit?: number
  }

  /**
   * Contractor.nomenclatures
   */
  export type Contractor$nomenclaturesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    where?: NomenclatureWhereInput
    orderBy?: NomenclatureOrderByWithRelationInput | NomenclatureOrderByWithRelationInput[]
    cursor?: NomenclatureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NomenclatureScalarFieldEnum | NomenclatureScalarFieldEnum[]
  }

  /**
   * Contractor without action
   */
  export type ContractorDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
  }


  /**
   * Model Nomenclature
   */

  export type AggregateNomenclature = {
    _count: NomenclatureCountAggregateOutputType | null
    _min: NomenclatureMinAggregateOutputType | null
    _max: NomenclatureMaxAggregateOutputType | null
  }

  export type NomenclatureMinAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    displayName: string | null
    productBarcode: string | null
    volume: string | null
    egaisCode: string | null
    expirationDate: string | null
    alcoholPercent: string | null
    contractorId: string | null
    labelBox: string | null
    labelPallet: string | null
    externalCode: string | null
    adInfo1: string | null
    adInfo2: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type NomenclatureMaxAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    displayName: string | null
    productBarcode: string | null
    volume: string | null
    egaisCode: string | null
    expirationDate: string | null
    alcoholPercent: string | null
    contractorId: string | null
    labelBox: string | null
    labelPallet: string | null
    externalCode: string | null
    adInfo1: string | null
    adInfo2: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type NomenclatureCountAggregateOutputType = {
    id: number
    code: number
    name: number
    displayName: number
    productBarcode: number
    volume: number
    egaisCode: number
    expirationDate: number
    alcoholPercent: number
    contractorId: number
    labelBox: number
    labelPallet: number
    externalCode: number
    adInfo1: number
    adInfo2: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type NomenclatureMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    displayName?: true
    productBarcode?: true
    volume?: true
    egaisCode?: true
    expirationDate?: true
    alcoholPercent?: true
    contractorId?: true
    labelBox?: true
    labelPallet?: true
    externalCode?: true
    adInfo1?: true
    adInfo2?: true
    createdAt?: true
    updatedAt?: true
  }

  export type NomenclatureMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    displayName?: true
    productBarcode?: true
    volume?: true
    egaisCode?: true
    expirationDate?: true
    alcoholPercent?: true
    contractorId?: true
    labelBox?: true
    labelPallet?: true
    externalCode?: true
    adInfo1?: true
    adInfo2?: true
    createdAt?: true
    updatedAt?: true
  }

  export type NomenclatureCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    displayName?: true
    productBarcode?: true
    volume?: true
    egaisCode?: true
    expirationDate?: true
    alcoholPercent?: true
    contractorId?: true
    labelBox?: true
    labelPallet?: true
    externalCode?: true
    adInfo1?: true
    adInfo2?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type NomenclatureAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Nomenclature to aggregate.
     */
    where?: NomenclatureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Nomenclatures to fetch.
     */
    orderBy?: NomenclatureOrderByWithRelationInput | NomenclatureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NomenclatureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Nomenclatures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Nomenclatures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Nomenclatures
    **/
    _count?: true | NomenclatureCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NomenclatureMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NomenclatureMaxAggregateInputType
  }

  export type GetNomenclatureAggregateType<T extends NomenclatureAggregateArgs> = {
        [P in keyof T & keyof AggregateNomenclature]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNomenclature[P]>
      : GetScalarType<T[P], AggregateNomenclature[P]>
  }




  export type NomenclatureGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NomenclatureWhereInput
    orderBy?: NomenclatureOrderByWithAggregationInput | NomenclatureOrderByWithAggregationInput[]
    by: NomenclatureScalarFieldEnum[] | NomenclatureScalarFieldEnum
    having?: NomenclatureScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NomenclatureCountAggregateInputType | true
    _min?: NomenclatureMinAggregateInputType
    _max?: NomenclatureMaxAggregateInputType
  }

  export type NomenclatureGroupByOutputType = {
    id: string
    code: string | null
    name: string | null
    displayName: string | null
    productBarcode: string | null
    volume: string | null
    egaisCode: string | null
    expirationDate: string | null
    alcoholPercent: string | null
    contractorId: string | null
    labelBox: string | null
    labelPallet: string | null
    externalCode: string | null
    adInfo1: string | null
    adInfo2: string | null
    createdAt: Date
    updatedAt: Date
    _count: NomenclatureCountAggregateOutputType | null
    _min: NomenclatureMinAggregateOutputType | null
    _max: NomenclatureMaxAggregateOutputType | null
  }

  type GetNomenclatureGroupByPayload<T extends NomenclatureGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NomenclatureGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NomenclatureGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NomenclatureGroupByOutputType[P]>
            : GetScalarType<T[P], NomenclatureGroupByOutputType[P]>
        }
      >
    >


  export type NomenclatureSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    displayName?: boolean
    productBarcode?: boolean
    volume?: boolean
    egaisCode?: boolean
    expirationDate?: boolean
    alcoholPercent?: boolean
    contractorId?: boolean
    labelBox?: boolean
    labelPallet?: boolean
    externalCode?: boolean
    adInfo1?: boolean
    adInfo2?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contractor?: boolean | Nomenclature$contractorArgs<ExtArgs>
  }, ExtArgs["result"]["nomenclature"]>

  export type NomenclatureSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    displayName?: boolean
    productBarcode?: boolean
    volume?: boolean
    egaisCode?: boolean
    expirationDate?: boolean
    alcoholPercent?: boolean
    contractorId?: boolean
    labelBox?: boolean
    labelPallet?: boolean
    externalCode?: boolean
    adInfo1?: boolean
    adInfo2?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contractor?: boolean | Nomenclature$contractorArgs<ExtArgs>
  }, ExtArgs["result"]["nomenclature"]>

  export type NomenclatureSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    displayName?: boolean
    productBarcode?: boolean
    volume?: boolean
    egaisCode?: boolean
    expirationDate?: boolean
    alcoholPercent?: boolean
    contractorId?: boolean
    labelBox?: boolean
    labelPallet?: boolean
    externalCode?: boolean
    adInfo1?: boolean
    adInfo2?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contractor?: boolean | Nomenclature$contractorArgs<ExtArgs>
  }, ExtArgs["result"]["nomenclature"]>

  export type NomenclatureSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    displayName?: boolean
    productBarcode?: boolean
    volume?: boolean
    egaisCode?: boolean
    expirationDate?: boolean
    alcoholPercent?: boolean
    contractorId?: boolean
    labelBox?: boolean
    labelPallet?: boolean
    externalCode?: boolean
    adInfo1?: boolean
    adInfo2?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type NomenclatureOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "displayName" | "productBarcode" | "volume" | "egaisCode" | "expirationDate" | "alcoholPercent" | "contractorId" | "labelBox" | "labelPallet" | "externalCode" | "adInfo1" | "adInfo2" | "createdAt" | "updatedAt", ExtArgs["result"]["nomenclature"]>
  export type NomenclatureInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contractor?: boolean | Nomenclature$contractorArgs<ExtArgs>
  }
  export type NomenclatureIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contractor?: boolean | Nomenclature$contractorArgs<ExtArgs>
  }
  export type NomenclatureIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contractor?: boolean | Nomenclature$contractorArgs<ExtArgs>
  }

  export type $NomenclaturePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Nomenclature"
    objects: {
      contractor: Prisma.$ContractorPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string | null
      name: string | null
      displayName: string | null
      productBarcode: string | null
      volume: string | null
      egaisCode: string | null
      expirationDate: string | null
      alcoholPercent: string | null
      contractorId: string | null
      labelBox: string | null
      labelPallet: string | null
      externalCode: string | null
      adInfo1: string | null
      adInfo2: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["nomenclature"]>
    composites: {}
  }

  type NomenclatureGetPayload<S extends boolean | null | undefined | NomenclatureDefaultArgs> = $Result.GetResult<Prisma.$NomenclaturePayload, S>

  type NomenclatureCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NomenclatureFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NomenclatureCountAggregateInputType | true
    }

  export interface NomenclatureDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Nomenclature'], meta: { name: 'Nomenclature' } }
    /**
     * Find zero or one Nomenclature that matches the filter.
     * @param {NomenclatureFindUniqueArgs} args - Arguments to find a Nomenclature
     * @example
     * // Get one Nomenclature
     * const nomenclature = await prisma.nomenclature.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NomenclatureFindUniqueArgs>(args: SelectSubset<T, NomenclatureFindUniqueArgs<ExtArgs>>): Prisma__NomenclatureClient<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Nomenclature that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NomenclatureFindUniqueOrThrowArgs} args - Arguments to find a Nomenclature
     * @example
     * // Get one Nomenclature
     * const nomenclature = await prisma.nomenclature.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NomenclatureFindUniqueOrThrowArgs>(args: SelectSubset<T, NomenclatureFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NomenclatureClient<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Nomenclature that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NomenclatureFindFirstArgs} args - Arguments to find a Nomenclature
     * @example
     * // Get one Nomenclature
     * const nomenclature = await prisma.nomenclature.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NomenclatureFindFirstArgs>(args?: SelectSubset<T, NomenclatureFindFirstArgs<ExtArgs>>): Prisma__NomenclatureClient<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Nomenclature that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NomenclatureFindFirstOrThrowArgs} args - Arguments to find a Nomenclature
     * @example
     * // Get one Nomenclature
     * const nomenclature = await prisma.nomenclature.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NomenclatureFindFirstOrThrowArgs>(args?: SelectSubset<T, NomenclatureFindFirstOrThrowArgs<ExtArgs>>): Prisma__NomenclatureClient<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Nomenclatures that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NomenclatureFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Nomenclatures
     * const nomenclatures = await prisma.nomenclature.findMany()
     * 
     * // Get first 10 Nomenclatures
     * const nomenclatures = await prisma.nomenclature.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const nomenclatureWithIdOnly = await prisma.nomenclature.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NomenclatureFindManyArgs>(args?: SelectSubset<T, NomenclatureFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Nomenclature.
     * @param {NomenclatureCreateArgs} args - Arguments to create a Nomenclature.
     * @example
     * // Create one Nomenclature
     * const Nomenclature = await prisma.nomenclature.create({
     *   data: {
     *     // ... data to create a Nomenclature
     *   }
     * })
     * 
     */
    create<T extends NomenclatureCreateArgs>(args: SelectSubset<T, NomenclatureCreateArgs<ExtArgs>>): Prisma__NomenclatureClient<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Nomenclatures.
     * @param {NomenclatureCreateManyArgs} args - Arguments to create many Nomenclatures.
     * @example
     * // Create many Nomenclatures
     * const nomenclature = await prisma.nomenclature.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NomenclatureCreateManyArgs>(args?: SelectSubset<T, NomenclatureCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Nomenclatures and returns the data saved in the database.
     * @param {NomenclatureCreateManyAndReturnArgs} args - Arguments to create many Nomenclatures.
     * @example
     * // Create many Nomenclatures
     * const nomenclature = await prisma.nomenclature.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Nomenclatures and only return the `id`
     * const nomenclatureWithIdOnly = await prisma.nomenclature.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NomenclatureCreateManyAndReturnArgs>(args?: SelectSubset<T, NomenclatureCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Nomenclature.
     * @param {NomenclatureDeleteArgs} args - Arguments to delete one Nomenclature.
     * @example
     * // Delete one Nomenclature
     * const Nomenclature = await prisma.nomenclature.delete({
     *   where: {
     *     // ... filter to delete one Nomenclature
     *   }
     * })
     * 
     */
    delete<T extends NomenclatureDeleteArgs>(args: SelectSubset<T, NomenclatureDeleteArgs<ExtArgs>>): Prisma__NomenclatureClient<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Nomenclature.
     * @param {NomenclatureUpdateArgs} args - Arguments to update one Nomenclature.
     * @example
     * // Update one Nomenclature
     * const nomenclature = await prisma.nomenclature.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NomenclatureUpdateArgs>(args: SelectSubset<T, NomenclatureUpdateArgs<ExtArgs>>): Prisma__NomenclatureClient<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Nomenclatures.
     * @param {NomenclatureDeleteManyArgs} args - Arguments to filter Nomenclatures to delete.
     * @example
     * // Delete a few Nomenclatures
     * const { count } = await prisma.nomenclature.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NomenclatureDeleteManyArgs>(args?: SelectSubset<T, NomenclatureDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Nomenclatures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NomenclatureUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Nomenclatures
     * const nomenclature = await prisma.nomenclature.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NomenclatureUpdateManyArgs>(args: SelectSubset<T, NomenclatureUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Nomenclatures and returns the data updated in the database.
     * @param {NomenclatureUpdateManyAndReturnArgs} args - Arguments to update many Nomenclatures.
     * @example
     * // Update many Nomenclatures
     * const nomenclature = await prisma.nomenclature.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Nomenclatures and only return the `id`
     * const nomenclatureWithIdOnly = await prisma.nomenclature.updateManyAndReturn({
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
    updateManyAndReturn<T extends NomenclatureUpdateManyAndReturnArgs>(args: SelectSubset<T, NomenclatureUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Nomenclature.
     * @param {NomenclatureUpsertArgs} args - Arguments to update or create a Nomenclature.
     * @example
     * // Update or create a Nomenclature
     * const nomenclature = await prisma.nomenclature.upsert({
     *   create: {
     *     // ... data to create a Nomenclature
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Nomenclature we want to update
     *   }
     * })
     */
    upsert<T extends NomenclatureUpsertArgs>(args: SelectSubset<T, NomenclatureUpsertArgs<ExtArgs>>): Prisma__NomenclatureClient<$Result.GetResult<Prisma.$NomenclaturePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Nomenclatures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NomenclatureCountArgs} args - Arguments to filter Nomenclatures to count.
     * @example
     * // Count the number of Nomenclatures
     * const count = await prisma.nomenclature.count({
     *   where: {
     *     // ... the filter for the Nomenclatures we want to count
     *   }
     * })
    **/
    count<T extends NomenclatureCountArgs>(
      args?: Subset<T, NomenclatureCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NomenclatureCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Nomenclature.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NomenclatureAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends NomenclatureAggregateArgs>(args: Subset<T, NomenclatureAggregateArgs>): Prisma.PrismaPromise<GetNomenclatureAggregateType<T>>

    /**
     * Group by Nomenclature.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NomenclatureGroupByArgs} args - Group by arguments.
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
      T extends NomenclatureGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NomenclatureGroupByArgs['orderBy'] }
        : { orderBy?: NomenclatureGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, NomenclatureGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNomenclatureGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Nomenclature model
   */
  readonly fields: NomenclatureFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Nomenclature.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NomenclatureClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    contractor<T extends Nomenclature$contractorArgs<ExtArgs> = {}>(args?: Subset<T, Nomenclature$contractorArgs<ExtArgs>>): Prisma__ContractorClient<$Result.GetResult<Prisma.$ContractorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Nomenclature model
   */
  interface NomenclatureFieldRefs {
    readonly id: FieldRef<"Nomenclature", 'String'>
    readonly code: FieldRef<"Nomenclature", 'String'>
    readonly name: FieldRef<"Nomenclature", 'String'>
    readonly displayName: FieldRef<"Nomenclature", 'String'>
    readonly productBarcode: FieldRef<"Nomenclature", 'String'>
    readonly volume: FieldRef<"Nomenclature", 'String'>
    readonly egaisCode: FieldRef<"Nomenclature", 'String'>
    readonly expirationDate: FieldRef<"Nomenclature", 'String'>
    readonly alcoholPercent: FieldRef<"Nomenclature", 'String'>
    readonly contractorId: FieldRef<"Nomenclature", 'String'>
    readonly labelBox: FieldRef<"Nomenclature", 'String'>
    readonly labelPallet: FieldRef<"Nomenclature", 'String'>
    readonly externalCode: FieldRef<"Nomenclature", 'String'>
    readonly adInfo1: FieldRef<"Nomenclature", 'String'>
    readonly adInfo2: FieldRef<"Nomenclature", 'String'>
    readonly createdAt: FieldRef<"Nomenclature", 'DateTime'>
    readonly updatedAt: FieldRef<"Nomenclature", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Nomenclature findUnique
   */
  export type NomenclatureFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    /**
     * Filter, which Nomenclature to fetch.
     */
    where: NomenclatureWhereUniqueInput
  }

  /**
   * Nomenclature findUniqueOrThrow
   */
  export type NomenclatureFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    /**
     * Filter, which Nomenclature to fetch.
     */
    where: NomenclatureWhereUniqueInput
  }

  /**
   * Nomenclature findFirst
   */
  export type NomenclatureFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    /**
     * Filter, which Nomenclature to fetch.
     */
    where?: NomenclatureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Nomenclatures to fetch.
     */
    orderBy?: NomenclatureOrderByWithRelationInput | NomenclatureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Nomenclatures.
     */
    cursor?: NomenclatureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Nomenclatures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Nomenclatures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Nomenclatures.
     */
    distinct?: NomenclatureScalarFieldEnum | NomenclatureScalarFieldEnum[]
  }

  /**
   * Nomenclature findFirstOrThrow
   */
  export type NomenclatureFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    /**
     * Filter, which Nomenclature to fetch.
     */
    where?: NomenclatureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Nomenclatures to fetch.
     */
    orderBy?: NomenclatureOrderByWithRelationInput | NomenclatureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Nomenclatures.
     */
    cursor?: NomenclatureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Nomenclatures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Nomenclatures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Nomenclatures.
     */
    distinct?: NomenclatureScalarFieldEnum | NomenclatureScalarFieldEnum[]
  }

  /**
   * Nomenclature findMany
   */
  export type NomenclatureFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    /**
     * Filter, which Nomenclatures to fetch.
     */
    where?: NomenclatureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Nomenclatures to fetch.
     */
    orderBy?: NomenclatureOrderByWithRelationInput | NomenclatureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Nomenclatures.
     */
    cursor?: NomenclatureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Nomenclatures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Nomenclatures.
     */
    skip?: number
    distinct?: NomenclatureScalarFieldEnum | NomenclatureScalarFieldEnum[]
  }

  /**
   * Nomenclature create
   */
  export type NomenclatureCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    /**
     * The data needed to create a Nomenclature.
     */
    data: XOR<NomenclatureCreateInput, NomenclatureUncheckedCreateInput>
  }

  /**
   * Nomenclature createMany
   */
  export type NomenclatureCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Nomenclatures.
     */
    data: NomenclatureCreateManyInput | NomenclatureCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Nomenclature createManyAndReturn
   */
  export type NomenclatureCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * The data used to create many Nomenclatures.
     */
    data: NomenclatureCreateManyInput | NomenclatureCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Nomenclature update
   */
  export type NomenclatureUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    /**
     * The data needed to update a Nomenclature.
     */
    data: XOR<NomenclatureUpdateInput, NomenclatureUncheckedUpdateInput>
    /**
     * Choose, which Nomenclature to update.
     */
    where: NomenclatureWhereUniqueInput
  }

  /**
   * Nomenclature updateMany
   */
  export type NomenclatureUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Nomenclatures.
     */
    data: XOR<NomenclatureUpdateManyMutationInput, NomenclatureUncheckedUpdateManyInput>
    /**
     * Filter which Nomenclatures to update
     */
    where?: NomenclatureWhereInput
    /**
     * Limit how many Nomenclatures to update.
     */
    limit?: number
  }

  /**
   * Nomenclature updateManyAndReturn
   */
  export type NomenclatureUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * The data used to update Nomenclatures.
     */
    data: XOR<NomenclatureUpdateManyMutationInput, NomenclatureUncheckedUpdateManyInput>
    /**
     * Filter which Nomenclatures to update
     */
    where?: NomenclatureWhereInput
    /**
     * Limit how many Nomenclatures to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Nomenclature upsert
   */
  export type NomenclatureUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    /**
     * The filter to search for the Nomenclature to update in case it exists.
     */
    where: NomenclatureWhereUniqueInput
    /**
     * In case the Nomenclature found by the `where` argument doesn't exist, create a new Nomenclature with this data.
     */
    create: XOR<NomenclatureCreateInput, NomenclatureUncheckedCreateInput>
    /**
     * In case the Nomenclature was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NomenclatureUpdateInput, NomenclatureUncheckedUpdateInput>
  }

  /**
   * Nomenclature delete
   */
  export type NomenclatureDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
    /**
     * Filter which Nomenclature to delete.
     */
    where: NomenclatureWhereUniqueInput
  }

  /**
   * Nomenclature deleteMany
   */
  export type NomenclatureDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Nomenclatures to delete
     */
    where?: NomenclatureWhereInput
    /**
     * Limit how many Nomenclatures to delete.
     */
    limit?: number
  }

  /**
   * Nomenclature.contractor
   */
  export type Nomenclature$contractorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contractor
     */
    select?: ContractorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contractor
     */
    omit?: ContractorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractorInclude<ExtArgs> | null
    where?: ContractorWhereInput
  }

  /**
   * Nomenclature without action
   */
  export type NomenclatureDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Nomenclature
     */
    select?: NomenclatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Nomenclature
     */
    omit?: NomenclatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NomenclatureInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ReportsScalarFieldEnum: {
    id: 'id',
    agent: 'agent',
    gtin: 'gtin',
    bbd: 'bbd',
    batch: 'batch',
    name: 'name',
    description: 'description',
    fullName: 'fullName',
    productBarcode: 'productBarcode',
    volume: 'volume',
    contractorEgaisId: 'contractorEgaisId',
    expirationDate: 'expirationDate',
    alcoholPercent: 'alcoholPercent',
    labelBox: 'labelBox',
    labelPallet: 'labelPallet',
    dateManufacture: 'dateManufacture',
    productionPlan: 'productionPlan',
    orderNumber: 'orderNumber',
    qualityCertificate: 'qualityCertificate',
    piecesPerPackage: 'piecesPerPackage',
    packagingPerPallet: 'packagingPerPallet',
    labelsPerBox: 'labelsPerBox',
    labelsPerPallet: 'labelsPerPallet',
    nl: 'nl',
    adInfo1: 'adInfo1',
    adInfo2: 'adInfo2',
    operatingHours: 'operatingHours',
    db: 'db',
    docId: 'docId',
    status: 'status',
    marking: 'marking',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ReportsScalarFieldEnum = (typeof ReportsScalarFieldEnum)[keyof typeof ReportsScalarFieldEnum]


  export const CodesScalarFieldEnum: {
    id: 'id',
    code: 'code',
    boxNumber: 'boxNumber',
    boxLabel: 'boxLabel',
    palletNumber: 'palletNumber',
    palletLabel: 'palletLabel',
    status: 'status',
    reportId: 'reportId',
    boxId: 'boxId'
  };

  export type CodesScalarFieldEnum = (typeof CodesScalarFieldEnum)[keyof typeof CodesScalarFieldEnum]


  export const PalletScalarFieldEnum: {
    id: 'id',
    palletNumber: 'palletNumber',
    palletLabel: 'palletLabel',
    status: 'status',
    reportId: 'reportId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PalletScalarFieldEnum = (typeof PalletScalarFieldEnum)[keyof typeof PalletScalarFieldEnum]


  export const BoxScalarFieldEnum: {
    id: 'id',
    boxNumber: 'boxNumber',
    boxLabel: 'boxLabel',
    status: 'status',
    reportId: 'reportId',
    palletId: 'palletId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type BoxScalarFieldEnum = (typeof BoxScalarFieldEnum)[keyof typeof BoxScalarFieldEnum]


  export const ContractorScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    exportFormat: 'exportFormat',
    barcodeType: 'barcodeType',
    fileNameFormat: 'fileNameFormat',
    lineNumber: 'lineNumber',
    contractorEgaisId: 'contractorEgaisId',
    shipperEgaisId: 'shipperEgaisId',
    shipperName: 'shipperName',
    recipientEgaisId: 'recipientEgaisId',
    recipientName: 'recipientName',
    ssccExtension: 'ssccExtension',
    gs1Code: 'gs1Code',
    additionalInfo: 'additionalInfo',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ContractorScalarFieldEnum = (typeof ContractorScalarFieldEnum)[keyof typeof ContractorScalarFieldEnum]


  export const NomenclatureScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    displayName: 'displayName',
    productBarcode: 'productBarcode',
    volume: 'volume',
    egaisCode: 'egaisCode',
    expirationDate: 'expirationDate',
    alcoholPercent: 'alcoholPercent',
    contractorId: 'contractorId',
    labelBox: 'labelBox',
    labelPallet: 'labelPallet',
    externalCode: 'externalCode',
    adInfo1: 'adInfo1',
    adInfo2: 'adInfo2',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type NomenclatureScalarFieldEnum = (typeof NomenclatureScalarFieldEnum)[keyof typeof NomenclatureScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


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
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'ReportStatus'
   */
  export type EnumReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatus'>
    


  /**
   * Reference to a field of type 'ReportStatus[]'
   */
  export type ListEnumReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatus[]'>
    


  /**
   * Reference to a field of type 'ReportStatusMarking'
   */
  export type EnumReportStatusMarkingFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatusMarking'>
    


  /**
   * Reference to a field of type 'ReportStatusMarking[]'
   */
  export type ListEnumReportStatusMarkingFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatusMarking[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'CodeStatus'
   */
  export type EnumCodeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CodeStatus'>
    


  /**
   * Reference to a field of type 'CodeStatus[]'
   */
  export type ListEnumCodeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CodeStatus[]'>
    


  /**
   * Reference to a field of type 'PalletStatus'
   */
  export type EnumPalletStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PalletStatus'>
    


  /**
   * Reference to a field of type 'PalletStatus[]'
   */
  export type ListEnumPalletStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PalletStatus[]'>
    


  /**
   * Reference to a field of type 'BoxStatus'
   */
  export type EnumBoxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BoxStatus'>
    


  /**
   * Reference to a field of type 'BoxStatus[]'
   */
  export type ListEnumBoxStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BoxStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ReportsWhereInput = {
    AND?: ReportsWhereInput | ReportsWhereInput[]
    OR?: ReportsWhereInput[]
    NOT?: ReportsWhereInput | ReportsWhereInput[]
    id?: StringFilter<"Reports"> | string
    agent?: StringNullableFilter<"Reports"> | string | null
    gtin?: StringFilter<"Reports"> | string
    bbd?: StringFilter<"Reports"> | string
    batch?: StringNullableFilter<"Reports"> | string | null
    name?: StringNullableFilter<"Reports"> | string | null
    description?: StringNullableFilter<"Reports"> | string | null
    fullName?: StringNullableFilter<"Reports"> | string | null
    productBarcode?: StringNullableFilter<"Reports"> | string | null
    volume?: StringNullableFilter<"Reports"> | string | null
    contractorEgaisId?: StringNullableFilter<"Reports"> | string | null
    expirationDate?: StringNullableFilter<"Reports"> | string | null
    alcoholPercent?: StringNullableFilter<"Reports"> | string | null
    labelBox?: StringNullableFilter<"Reports"> | string | null
    labelPallet?: StringNullableFilter<"Reports"> | string | null
    dateManufacture?: StringNullableFilter<"Reports"> | string | null
    productionPlan?: StringNullableFilter<"Reports"> | string | null
    orderNumber?: StringNullableFilter<"Reports"> | string | null
    qualityCertificate?: StringNullableFilter<"Reports"> | string | null
    piecesPerPackage?: StringNullableFilter<"Reports"> | string | null
    packagingPerPallet?: StringNullableFilter<"Reports"> | string | null
    labelsPerBox?: StringNullableFilter<"Reports"> | string | null
    labelsPerPallet?: StringNullableFilter<"Reports"> | string | null
    nl?: StringNullableFilter<"Reports"> | string | null
    adInfo1?: StringNullableFilter<"Reports"> | string | null
    adInfo2?: StringNullableFilter<"Reports"> | string | null
    operatingHours?: StringNullableFilter<"Reports"> | string | null
    db?: StringNullableFilter<"Reports"> | string | null
    docId?: StringNullableFilter<"Reports"> | string | null
    status?: EnumReportStatusFilter<"Reports"> | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFilter<"Reports"> | $Enums.ReportStatusMarking
    createdAt?: DateTimeFilter<"Reports"> | Date | string
    updatedAt?: DateTimeFilter<"Reports"> | Date | string
    codes?: CodesListRelationFilter
    pallets?: PalletListRelationFilter
    boxes?: BoxListRelationFilter
  }

  export type ReportsOrderByWithRelationInput = {
    id?: SortOrder
    agent?: SortOrderInput | SortOrder
    gtin?: SortOrder
    bbd?: SortOrder
    batch?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    fullName?: SortOrderInput | SortOrder
    productBarcode?: SortOrderInput | SortOrder
    volume?: SortOrderInput | SortOrder
    contractorEgaisId?: SortOrderInput | SortOrder
    expirationDate?: SortOrderInput | SortOrder
    alcoholPercent?: SortOrderInput | SortOrder
    labelBox?: SortOrderInput | SortOrder
    labelPallet?: SortOrderInput | SortOrder
    dateManufacture?: SortOrderInput | SortOrder
    productionPlan?: SortOrderInput | SortOrder
    orderNumber?: SortOrderInput | SortOrder
    qualityCertificate?: SortOrderInput | SortOrder
    piecesPerPackage?: SortOrderInput | SortOrder
    packagingPerPallet?: SortOrderInput | SortOrder
    labelsPerBox?: SortOrderInput | SortOrder
    labelsPerPallet?: SortOrderInput | SortOrder
    nl?: SortOrderInput | SortOrder
    adInfo1?: SortOrderInput | SortOrder
    adInfo2?: SortOrderInput | SortOrder
    operatingHours?: SortOrderInput | SortOrder
    db?: SortOrderInput | SortOrder
    docId?: SortOrderInput | SortOrder
    status?: SortOrder
    marking?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    codes?: CodesOrderByRelationAggregateInput
    pallets?: PalletOrderByRelationAggregateInput
    boxes?: BoxOrderByRelationAggregateInput
  }

  export type ReportsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ReportsWhereInput | ReportsWhereInput[]
    OR?: ReportsWhereInput[]
    NOT?: ReportsWhereInput | ReportsWhereInput[]
    agent?: StringNullableFilter<"Reports"> | string | null
    gtin?: StringFilter<"Reports"> | string
    bbd?: StringFilter<"Reports"> | string
    batch?: StringNullableFilter<"Reports"> | string | null
    name?: StringNullableFilter<"Reports"> | string | null
    description?: StringNullableFilter<"Reports"> | string | null
    fullName?: StringNullableFilter<"Reports"> | string | null
    productBarcode?: StringNullableFilter<"Reports"> | string | null
    volume?: StringNullableFilter<"Reports"> | string | null
    contractorEgaisId?: StringNullableFilter<"Reports"> | string | null
    expirationDate?: StringNullableFilter<"Reports"> | string | null
    alcoholPercent?: StringNullableFilter<"Reports"> | string | null
    labelBox?: StringNullableFilter<"Reports"> | string | null
    labelPallet?: StringNullableFilter<"Reports"> | string | null
    dateManufacture?: StringNullableFilter<"Reports"> | string | null
    productionPlan?: StringNullableFilter<"Reports"> | string | null
    orderNumber?: StringNullableFilter<"Reports"> | string | null
    qualityCertificate?: StringNullableFilter<"Reports"> | string | null
    piecesPerPackage?: StringNullableFilter<"Reports"> | string | null
    packagingPerPallet?: StringNullableFilter<"Reports"> | string | null
    labelsPerBox?: StringNullableFilter<"Reports"> | string | null
    labelsPerPallet?: StringNullableFilter<"Reports"> | string | null
    nl?: StringNullableFilter<"Reports"> | string | null
    adInfo1?: StringNullableFilter<"Reports"> | string | null
    adInfo2?: StringNullableFilter<"Reports"> | string | null
    operatingHours?: StringNullableFilter<"Reports"> | string | null
    db?: StringNullableFilter<"Reports"> | string | null
    docId?: StringNullableFilter<"Reports"> | string | null
    status?: EnumReportStatusFilter<"Reports"> | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFilter<"Reports"> | $Enums.ReportStatusMarking
    createdAt?: DateTimeFilter<"Reports"> | Date | string
    updatedAt?: DateTimeFilter<"Reports"> | Date | string
    codes?: CodesListRelationFilter
    pallets?: PalletListRelationFilter
    boxes?: BoxListRelationFilter
  }, "id">

  export type ReportsOrderByWithAggregationInput = {
    id?: SortOrder
    agent?: SortOrderInput | SortOrder
    gtin?: SortOrder
    bbd?: SortOrder
    batch?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    fullName?: SortOrderInput | SortOrder
    productBarcode?: SortOrderInput | SortOrder
    volume?: SortOrderInput | SortOrder
    contractorEgaisId?: SortOrderInput | SortOrder
    expirationDate?: SortOrderInput | SortOrder
    alcoholPercent?: SortOrderInput | SortOrder
    labelBox?: SortOrderInput | SortOrder
    labelPallet?: SortOrderInput | SortOrder
    dateManufacture?: SortOrderInput | SortOrder
    productionPlan?: SortOrderInput | SortOrder
    orderNumber?: SortOrderInput | SortOrder
    qualityCertificate?: SortOrderInput | SortOrder
    piecesPerPackage?: SortOrderInput | SortOrder
    packagingPerPallet?: SortOrderInput | SortOrder
    labelsPerBox?: SortOrderInput | SortOrder
    labelsPerPallet?: SortOrderInput | SortOrder
    nl?: SortOrderInput | SortOrder
    adInfo1?: SortOrderInput | SortOrder
    adInfo2?: SortOrderInput | SortOrder
    operatingHours?: SortOrderInput | SortOrder
    db?: SortOrderInput | SortOrder
    docId?: SortOrderInput | SortOrder
    status?: SortOrder
    marking?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ReportsCountOrderByAggregateInput
    _max?: ReportsMaxOrderByAggregateInput
    _min?: ReportsMinOrderByAggregateInput
  }

  export type ReportsScalarWhereWithAggregatesInput = {
    AND?: ReportsScalarWhereWithAggregatesInput | ReportsScalarWhereWithAggregatesInput[]
    OR?: ReportsScalarWhereWithAggregatesInput[]
    NOT?: ReportsScalarWhereWithAggregatesInput | ReportsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Reports"> | string
    agent?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    gtin?: StringWithAggregatesFilter<"Reports"> | string
    bbd?: StringWithAggregatesFilter<"Reports"> | string
    batch?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    name?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    description?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    fullName?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    productBarcode?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    volume?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    contractorEgaisId?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    expirationDate?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    alcoholPercent?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    labelBox?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    labelPallet?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    dateManufacture?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    productionPlan?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    orderNumber?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    qualityCertificate?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    piecesPerPackage?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    packagingPerPallet?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    labelsPerBox?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    labelsPerPallet?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    nl?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    adInfo1?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    adInfo2?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    operatingHours?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    db?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    docId?: StringNullableWithAggregatesFilter<"Reports"> | string | null
    status?: EnumReportStatusWithAggregatesFilter<"Reports"> | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingWithAggregatesFilter<"Reports"> | $Enums.ReportStatusMarking
    createdAt?: DateTimeWithAggregatesFilter<"Reports"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Reports"> | Date | string
  }

  export type CodesWhereInput = {
    AND?: CodesWhereInput | CodesWhereInput[]
    OR?: CodesWhereInput[]
    NOT?: CodesWhereInput | CodesWhereInput[]
    id?: StringFilter<"Codes"> | string
    code?: StringFilter<"Codes"> | string
    boxNumber?: IntNullableFilter<"Codes"> | number | null
    boxLabel?: StringNullableFilter<"Codes"> | string | null
    palletNumber?: IntNullableFilter<"Codes"> | number | null
    palletLabel?: StringNullableFilter<"Codes"> | string | null
    status?: EnumCodeStatusFilter<"Codes"> | $Enums.CodeStatus
    reportId?: StringFilter<"Codes"> | string
    boxId?: StringNullableFilter<"Codes"> | string | null
    report?: XOR<ReportsScalarRelationFilter, ReportsWhereInput>
    box?: XOR<BoxNullableScalarRelationFilter, BoxWhereInput> | null
  }

  export type CodesOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    boxNumber?: SortOrderInput | SortOrder
    boxLabel?: SortOrderInput | SortOrder
    palletNumber?: SortOrderInput | SortOrder
    palletLabel?: SortOrderInput | SortOrder
    status?: SortOrder
    reportId?: SortOrder
    boxId?: SortOrderInput | SortOrder
    report?: ReportsOrderByWithRelationInput
    box?: BoxOrderByWithRelationInput
  }

  export type CodesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CodesWhereInput | CodesWhereInput[]
    OR?: CodesWhereInput[]
    NOT?: CodesWhereInput | CodesWhereInput[]
    code?: StringFilter<"Codes"> | string
    boxNumber?: IntNullableFilter<"Codes"> | number | null
    boxLabel?: StringNullableFilter<"Codes"> | string | null
    palletNumber?: IntNullableFilter<"Codes"> | number | null
    palletLabel?: StringNullableFilter<"Codes"> | string | null
    status?: EnumCodeStatusFilter<"Codes"> | $Enums.CodeStatus
    reportId?: StringFilter<"Codes"> | string
    boxId?: StringNullableFilter<"Codes"> | string | null
    report?: XOR<ReportsScalarRelationFilter, ReportsWhereInput>
    box?: XOR<BoxNullableScalarRelationFilter, BoxWhereInput> | null
  }, "id">

  export type CodesOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    boxNumber?: SortOrderInput | SortOrder
    boxLabel?: SortOrderInput | SortOrder
    palletNumber?: SortOrderInput | SortOrder
    palletLabel?: SortOrderInput | SortOrder
    status?: SortOrder
    reportId?: SortOrder
    boxId?: SortOrderInput | SortOrder
    _count?: CodesCountOrderByAggregateInput
    _avg?: CodesAvgOrderByAggregateInput
    _max?: CodesMaxOrderByAggregateInput
    _min?: CodesMinOrderByAggregateInput
    _sum?: CodesSumOrderByAggregateInput
  }

  export type CodesScalarWhereWithAggregatesInput = {
    AND?: CodesScalarWhereWithAggregatesInput | CodesScalarWhereWithAggregatesInput[]
    OR?: CodesScalarWhereWithAggregatesInput[]
    NOT?: CodesScalarWhereWithAggregatesInput | CodesScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Codes"> | string
    code?: StringWithAggregatesFilter<"Codes"> | string
    boxNumber?: IntNullableWithAggregatesFilter<"Codes"> | number | null
    boxLabel?: StringNullableWithAggregatesFilter<"Codes"> | string | null
    palletNumber?: IntNullableWithAggregatesFilter<"Codes"> | number | null
    palletLabel?: StringNullableWithAggregatesFilter<"Codes"> | string | null
    status?: EnumCodeStatusWithAggregatesFilter<"Codes"> | $Enums.CodeStatus
    reportId?: StringWithAggregatesFilter<"Codes"> | string
    boxId?: StringNullableWithAggregatesFilter<"Codes"> | string | null
  }

  export type PalletWhereInput = {
    AND?: PalletWhereInput | PalletWhereInput[]
    OR?: PalletWhereInput[]
    NOT?: PalletWhereInput | PalletWhereInput[]
    id?: StringFilter<"Pallet"> | string
    palletNumber?: IntNullableFilter<"Pallet"> | number | null
    palletLabel?: StringNullableFilter<"Pallet"> | string | null
    status?: EnumPalletStatusFilter<"Pallet"> | $Enums.PalletStatus
    reportId?: StringFilter<"Pallet"> | string
    createdAt?: DateTimeFilter<"Pallet"> | Date | string
    updatedAt?: DateTimeFilter<"Pallet"> | Date | string
    report?: XOR<ReportsScalarRelationFilter, ReportsWhereInput>
    boxes?: BoxListRelationFilter
  }

  export type PalletOrderByWithRelationInput = {
    id?: SortOrder
    palletNumber?: SortOrderInput | SortOrder
    palletLabel?: SortOrderInput | SortOrder
    status?: SortOrder
    reportId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    report?: ReportsOrderByWithRelationInput
    boxes?: BoxOrderByRelationAggregateInput
  }

  export type PalletWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PalletWhereInput | PalletWhereInput[]
    OR?: PalletWhereInput[]
    NOT?: PalletWhereInput | PalletWhereInput[]
    palletNumber?: IntNullableFilter<"Pallet"> | number | null
    palletLabel?: StringNullableFilter<"Pallet"> | string | null
    status?: EnumPalletStatusFilter<"Pallet"> | $Enums.PalletStatus
    reportId?: StringFilter<"Pallet"> | string
    createdAt?: DateTimeFilter<"Pallet"> | Date | string
    updatedAt?: DateTimeFilter<"Pallet"> | Date | string
    report?: XOR<ReportsScalarRelationFilter, ReportsWhereInput>
    boxes?: BoxListRelationFilter
  }, "id">

  export type PalletOrderByWithAggregationInput = {
    id?: SortOrder
    palletNumber?: SortOrderInput | SortOrder
    palletLabel?: SortOrderInput | SortOrder
    status?: SortOrder
    reportId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PalletCountOrderByAggregateInput
    _avg?: PalletAvgOrderByAggregateInput
    _max?: PalletMaxOrderByAggregateInput
    _min?: PalletMinOrderByAggregateInput
    _sum?: PalletSumOrderByAggregateInput
  }

  export type PalletScalarWhereWithAggregatesInput = {
    AND?: PalletScalarWhereWithAggregatesInput | PalletScalarWhereWithAggregatesInput[]
    OR?: PalletScalarWhereWithAggregatesInput[]
    NOT?: PalletScalarWhereWithAggregatesInput | PalletScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Pallet"> | string
    palletNumber?: IntNullableWithAggregatesFilter<"Pallet"> | number | null
    palletLabel?: StringNullableWithAggregatesFilter<"Pallet"> | string | null
    status?: EnumPalletStatusWithAggregatesFilter<"Pallet"> | $Enums.PalletStatus
    reportId?: StringWithAggregatesFilter<"Pallet"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Pallet"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Pallet"> | Date | string
  }

  export type BoxWhereInput = {
    AND?: BoxWhereInput | BoxWhereInput[]
    OR?: BoxWhereInput[]
    NOT?: BoxWhereInput | BoxWhereInput[]
    id?: StringFilter<"Box"> | string
    boxNumber?: IntNullableFilter<"Box"> | number | null
    boxLabel?: StringNullableFilter<"Box"> | string | null
    status?: EnumBoxStatusFilter<"Box"> | $Enums.BoxStatus
    reportId?: StringFilter<"Box"> | string
    palletId?: StringNullableFilter<"Box"> | string | null
    createdAt?: DateTimeFilter<"Box"> | Date | string
    updatedAt?: DateTimeFilter<"Box"> | Date | string
    report?: XOR<ReportsScalarRelationFilter, ReportsWhereInput>
    pallet?: XOR<PalletNullableScalarRelationFilter, PalletWhereInput> | null
    codes?: CodesListRelationFilter
  }

  export type BoxOrderByWithRelationInput = {
    id?: SortOrder
    boxNumber?: SortOrderInput | SortOrder
    boxLabel?: SortOrderInput | SortOrder
    status?: SortOrder
    reportId?: SortOrder
    palletId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    report?: ReportsOrderByWithRelationInput
    pallet?: PalletOrderByWithRelationInput
    codes?: CodesOrderByRelationAggregateInput
  }

  export type BoxWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BoxWhereInput | BoxWhereInput[]
    OR?: BoxWhereInput[]
    NOT?: BoxWhereInput | BoxWhereInput[]
    boxNumber?: IntNullableFilter<"Box"> | number | null
    boxLabel?: StringNullableFilter<"Box"> | string | null
    status?: EnumBoxStatusFilter<"Box"> | $Enums.BoxStatus
    reportId?: StringFilter<"Box"> | string
    palletId?: StringNullableFilter<"Box"> | string | null
    createdAt?: DateTimeFilter<"Box"> | Date | string
    updatedAt?: DateTimeFilter<"Box"> | Date | string
    report?: XOR<ReportsScalarRelationFilter, ReportsWhereInput>
    pallet?: XOR<PalletNullableScalarRelationFilter, PalletWhereInput> | null
    codes?: CodesListRelationFilter
  }, "id">

  export type BoxOrderByWithAggregationInput = {
    id?: SortOrder
    boxNumber?: SortOrderInput | SortOrder
    boxLabel?: SortOrderInput | SortOrder
    status?: SortOrder
    reportId?: SortOrder
    palletId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: BoxCountOrderByAggregateInput
    _avg?: BoxAvgOrderByAggregateInput
    _max?: BoxMaxOrderByAggregateInput
    _min?: BoxMinOrderByAggregateInput
    _sum?: BoxSumOrderByAggregateInput
  }

  export type BoxScalarWhereWithAggregatesInput = {
    AND?: BoxScalarWhereWithAggregatesInput | BoxScalarWhereWithAggregatesInput[]
    OR?: BoxScalarWhereWithAggregatesInput[]
    NOT?: BoxScalarWhereWithAggregatesInput | BoxScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Box"> | string
    boxNumber?: IntNullableWithAggregatesFilter<"Box"> | number | null
    boxLabel?: StringNullableWithAggregatesFilter<"Box"> | string | null
    status?: EnumBoxStatusWithAggregatesFilter<"Box"> | $Enums.BoxStatus
    reportId?: StringWithAggregatesFilter<"Box"> | string
    palletId?: StringNullableWithAggregatesFilter<"Box"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Box"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Box"> | Date | string
  }

  export type ContractorWhereInput = {
    AND?: ContractorWhereInput | ContractorWhereInput[]
    OR?: ContractorWhereInput[]
    NOT?: ContractorWhereInput | ContractorWhereInput[]
    id?: StringFilter<"Contractor"> | string
    code?: StringNullableFilter<"Contractor"> | string | null
    name?: StringNullableFilter<"Contractor"> | string | null
    exportFormat?: StringNullableFilter<"Contractor"> | string | null
    barcodeType?: StringNullableFilter<"Contractor"> | string | null
    fileNameFormat?: StringNullableFilter<"Contractor"> | string | null
    lineNumber?: StringNullableFilter<"Contractor"> | string | null
    contractorEgaisId?: StringNullableFilter<"Contractor"> | string | null
    shipperEgaisId?: StringNullableFilter<"Contractor"> | string | null
    shipperName?: StringNullableFilter<"Contractor"> | string | null
    recipientEgaisId?: StringNullableFilter<"Contractor"> | string | null
    recipientName?: StringNullableFilter<"Contractor"> | string | null
    ssccExtension?: StringNullableFilter<"Contractor"> | string | null
    gs1Code?: StringNullableFilter<"Contractor"> | string | null
    additionalInfo?: StringNullableFilter<"Contractor"> | string | null
    createdAt?: DateTimeFilter<"Contractor"> | Date | string
    updatedAt?: DateTimeFilter<"Contractor"> | Date | string
    nomenclatures?: NomenclatureListRelationFilter
  }

  export type ContractorOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    exportFormat?: SortOrderInput | SortOrder
    barcodeType?: SortOrderInput | SortOrder
    fileNameFormat?: SortOrderInput | SortOrder
    lineNumber?: SortOrderInput | SortOrder
    contractorEgaisId?: SortOrderInput | SortOrder
    shipperEgaisId?: SortOrderInput | SortOrder
    shipperName?: SortOrderInput | SortOrder
    recipientEgaisId?: SortOrderInput | SortOrder
    recipientName?: SortOrderInput | SortOrder
    ssccExtension?: SortOrderInput | SortOrder
    gs1Code?: SortOrderInput | SortOrder
    additionalInfo?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    nomenclatures?: NomenclatureOrderByRelationAggregateInput
  }

  export type ContractorWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ContractorWhereInput | ContractorWhereInput[]
    OR?: ContractorWhereInput[]
    NOT?: ContractorWhereInput | ContractorWhereInput[]
    code?: StringNullableFilter<"Contractor"> | string | null
    name?: StringNullableFilter<"Contractor"> | string | null
    exportFormat?: StringNullableFilter<"Contractor"> | string | null
    barcodeType?: StringNullableFilter<"Contractor"> | string | null
    fileNameFormat?: StringNullableFilter<"Contractor"> | string | null
    lineNumber?: StringNullableFilter<"Contractor"> | string | null
    contractorEgaisId?: StringNullableFilter<"Contractor"> | string | null
    shipperEgaisId?: StringNullableFilter<"Contractor"> | string | null
    shipperName?: StringNullableFilter<"Contractor"> | string | null
    recipientEgaisId?: StringNullableFilter<"Contractor"> | string | null
    recipientName?: StringNullableFilter<"Contractor"> | string | null
    ssccExtension?: StringNullableFilter<"Contractor"> | string | null
    gs1Code?: StringNullableFilter<"Contractor"> | string | null
    additionalInfo?: StringNullableFilter<"Contractor"> | string | null
    createdAt?: DateTimeFilter<"Contractor"> | Date | string
    updatedAt?: DateTimeFilter<"Contractor"> | Date | string
    nomenclatures?: NomenclatureListRelationFilter
  }, "id">

  export type ContractorOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    exportFormat?: SortOrderInput | SortOrder
    barcodeType?: SortOrderInput | SortOrder
    fileNameFormat?: SortOrderInput | SortOrder
    lineNumber?: SortOrderInput | SortOrder
    contractorEgaisId?: SortOrderInput | SortOrder
    shipperEgaisId?: SortOrderInput | SortOrder
    shipperName?: SortOrderInput | SortOrder
    recipientEgaisId?: SortOrderInput | SortOrder
    recipientName?: SortOrderInput | SortOrder
    ssccExtension?: SortOrderInput | SortOrder
    gs1Code?: SortOrderInput | SortOrder
    additionalInfo?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ContractorCountOrderByAggregateInput
    _max?: ContractorMaxOrderByAggregateInput
    _min?: ContractorMinOrderByAggregateInput
  }

  export type ContractorScalarWhereWithAggregatesInput = {
    AND?: ContractorScalarWhereWithAggregatesInput | ContractorScalarWhereWithAggregatesInput[]
    OR?: ContractorScalarWhereWithAggregatesInput[]
    NOT?: ContractorScalarWhereWithAggregatesInput | ContractorScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Contractor"> | string
    code?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    name?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    exportFormat?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    barcodeType?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    fileNameFormat?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    lineNumber?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    contractorEgaisId?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    shipperEgaisId?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    shipperName?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    recipientEgaisId?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    recipientName?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    ssccExtension?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    gs1Code?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    additionalInfo?: StringNullableWithAggregatesFilter<"Contractor"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Contractor"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Contractor"> | Date | string
  }

  export type NomenclatureWhereInput = {
    AND?: NomenclatureWhereInput | NomenclatureWhereInput[]
    OR?: NomenclatureWhereInput[]
    NOT?: NomenclatureWhereInput | NomenclatureWhereInput[]
    id?: StringFilter<"Nomenclature"> | string
    code?: StringNullableFilter<"Nomenclature"> | string | null
    name?: StringNullableFilter<"Nomenclature"> | string | null
    displayName?: StringNullableFilter<"Nomenclature"> | string | null
    productBarcode?: StringNullableFilter<"Nomenclature"> | string | null
    volume?: StringNullableFilter<"Nomenclature"> | string | null
    egaisCode?: StringNullableFilter<"Nomenclature"> | string | null
    expirationDate?: StringNullableFilter<"Nomenclature"> | string | null
    alcoholPercent?: StringNullableFilter<"Nomenclature"> | string | null
    contractorId?: StringNullableFilter<"Nomenclature"> | string | null
    labelBox?: StringNullableFilter<"Nomenclature"> | string | null
    labelPallet?: StringNullableFilter<"Nomenclature"> | string | null
    externalCode?: StringNullableFilter<"Nomenclature"> | string | null
    adInfo1?: StringNullableFilter<"Nomenclature"> | string | null
    adInfo2?: StringNullableFilter<"Nomenclature"> | string | null
    createdAt?: DateTimeFilter<"Nomenclature"> | Date | string
    updatedAt?: DateTimeFilter<"Nomenclature"> | Date | string
    contractor?: XOR<ContractorNullableScalarRelationFilter, ContractorWhereInput> | null
  }

  export type NomenclatureOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    displayName?: SortOrderInput | SortOrder
    productBarcode?: SortOrderInput | SortOrder
    volume?: SortOrderInput | SortOrder
    egaisCode?: SortOrderInput | SortOrder
    expirationDate?: SortOrderInput | SortOrder
    alcoholPercent?: SortOrderInput | SortOrder
    contractorId?: SortOrderInput | SortOrder
    labelBox?: SortOrderInput | SortOrder
    labelPallet?: SortOrderInput | SortOrder
    externalCode?: SortOrderInput | SortOrder
    adInfo1?: SortOrderInput | SortOrder
    adInfo2?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    contractor?: ContractorOrderByWithRelationInput
  }

  export type NomenclatureWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: NomenclatureWhereInput | NomenclatureWhereInput[]
    OR?: NomenclatureWhereInput[]
    NOT?: NomenclatureWhereInput | NomenclatureWhereInput[]
    code?: StringNullableFilter<"Nomenclature"> | string | null
    name?: StringNullableFilter<"Nomenclature"> | string | null
    displayName?: StringNullableFilter<"Nomenclature"> | string | null
    productBarcode?: StringNullableFilter<"Nomenclature"> | string | null
    volume?: StringNullableFilter<"Nomenclature"> | string | null
    egaisCode?: StringNullableFilter<"Nomenclature"> | string | null
    expirationDate?: StringNullableFilter<"Nomenclature"> | string | null
    alcoholPercent?: StringNullableFilter<"Nomenclature"> | string | null
    contractorId?: StringNullableFilter<"Nomenclature"> | string | null
    labelBox?: StringNullableFilter<"Nomenclature"> | string | null
    labelPallet?: StringNullableFilter<"Nomenclature"> | string | null
    externalCode?: StringNullableFilter<"Nomenclature"> | string | null
    adInfo1?: StringNullableFilter<"Nomenclature"> | string | null
    adInfo2?: StringNullableFilter<"Nomenclature"> | string | null
    createdAt?: DateTimeFilter<"Nomenclature"> | Date | string
    updatedAt?: DateTimeFilter<"Nomenclature"> | Date | string
    contractor?: XOR<ContractorNullableScalarRelationFilter, ContractorWhereInput> | null
  }, "id">

  export type NomenclatureOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    displayName?: SortOrderInput | SortOrder
    productBarcode?: SortOrderInput | SortOrder
    volume?: SortOrderInput | SortOrder
    egaisCode?: SortOrderInput | SortOrder
    expirationDate?: SortOrderInput | SortOrder
    alcoholPercent?: SortOrderInput | SortOrder
    contractorId?: SortOrderInput | SortOrder
    labelBox?: SortOrderInput | SortOrder
    labelPallet?: SortOrderInput | SortOrder
    externalCode?: SortOrderInput | SortOrder
    adInfo1?: SortOrderInput | SortOrder
    adInfo2?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: NomenclatureCountOrderByAggregateInput
    _max?: NomenclatureMaxOrderByAggregateInput
    _min?: NomenclatureMinOrderByAggregateInput
  }

  export type NomenclatureScalarWhereWithAggregatesInput = {
    AND?: NomenclatureScalarWhereWithAggregatesInput | NomenclatureScalarWhereWithAggregatesInput[]
    OR?: NomenclatureScalarWhereWithAggregatesInput[]
    NOT?: NomenclatureScalarWhereWithAggregatesInput | NomenclatureScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Nomenclature"> | string
    code?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    name?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    displayName?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    productBarcode?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    volume?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    egaisCode?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    expirationDate?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    alcoholPercent?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    contractorId?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    labelBox?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    labelPallet?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    externalCode?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    adInfo1?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    adInfo2?: StringNullableWithAggregatesFilter<"Nomenclature"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Nomenclature"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Nomenclature"> | Date | string
  }

  export type ReportsCreateInput = {
    id?: string
    agent?: string | null
    gtin: string
    bbd: string
    batch?: string | null
    name?: string | null
    description?: string | null
    fullName?: string | null
    productBarcode?: string | null
    volume?: string | null
    contractorEgaisId?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    dateManufacture?: string | null
    productionPlan?: string | null
    orderNumber?: string | null
    qualityCertificate?: string | null
    piecesPerPackage?: string | null
    packagingPerPallet?: string | null
    labelsPerBox?: string | null
    labelsPerPallet?: string | null
    nl?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    operatingHours?: string | null
    db?: string | null
    docId?: string | null
    status?: $Enums.ReportStatus
    marking?: $Enums.ReportStatusMarking
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesCreateNestedManyWithoutReportInput
    pallets?: PalletCreateNestedManyWithoutReportInput
    boxes?: BoxCreateNestedManyWithoutReportInput
  }

  export type ReportsUncheckedCreateInput = {
    id?: string
    agent?: string | null
    gtin: string
    bbd: string
    batch?: string | null
    name?: string | null
    description?: string | null
    fullName?: string | null
    productBarcode?: string | null
    volume?: string | null
    contractorEgaisId?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    dateManufacture?: string | null
    productionPlan?: string | null
    orderNumber?: string | null
    qualityCertificate?: string | null
    piecesPerPackage?: string | null
    packagingPerPallet?: string | null
    labelsPerBox?: string | null
    labelsPerPallet?: string | null
    nl?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    operatingHours?: string | null
    db?: string | null
    docId?: string | null
    status?: $Enums.ReportStatus
    marking?: $Enums.ReportStatusMarking
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesUncheckedCreateNestedManyWithoutReportInput
    pallets?: PalletUncheckedCreateNestedManyWithoutReportInput
    boxes?: BoxUncheckedCreateNestedManyWithoutReportInput
  }

  export type ReportsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUpdateManyWithoutReportNestedInput
    pallets?: PalletUpdateManyWithoutReportNestedInput
    boxes?: BoxUpdateManyWithoutReportNestedInput
  }

  export type ReportsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUncheckedUpdateManyWithoutReportNestedInput
    pallets?: PalletUncheckedUpdateManyWithoutReportNestedInput
    boxes?: BoxUncheckedUpdateManyWithoutReportNestedInput
  }

  export type ReportsCreateManyInput = {
    id?: string
    agent?: string | null
    gtin: string
    bbd: string
    batch?: string | null
    name?: string | null
    description?: string | null
    fullName?: string | null
    productBarcode?: string | null
    volume?: string | null
    contractorEgaisId?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    dateManufacture?: string | null
    productionPlan?: string | null
    orderNumber?: string | null
    qualityCertificate?: string | null
    piecesPerPackage?: string | null
    packagingPerPallet?: string | null
    labelsPerBox?: string | null
    labelsPerPallet?: string | null
    nl?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    operatingHours?: string | null
    db?: string | null
    docId?: string | null
    status?: $Enums.ReportStatus
    marking?: $Enums.ReportStatusMarking
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReportsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CodesCreateInput = {
    id?: string
    code: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    report: ReportsCreateNestedOneWithoutCodesInput
    box?: BoxCreateNestedOneWithoutCodesInput
  }

  export type CodesUncheckedCreateInput = {
    id?: string
    code: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    reportId: string
    boxId?: string | null
  }

  export type CodesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    report?: ReportsUpdateOneRequiredWithoutCodesNestedInput
    box?: BoxUpdateOneWithoutCodesNestedInput
  }

  export type CodesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    reportId?: StringFieldUpdateOperationsInput | string
    boxId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CodesCreateManyInput = {
    id?: string
    code: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    reportId: string
    boxId?: string | null
  }

  export type CodesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
  }

  export type CodesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    reportId?: StringFieldUpdateOperationsInput | string
    boxId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PalletCreateInput = {
    id?: string
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.PalletStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    report: ReportsCreateNestedOneWithoutPalletsInput
    boxes?: BoxCreateNestedManyWithoutPalletInput
  }

  export type PalletUncheckedCreateInput = {
    id?: string
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.PalletStatus
    reportId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    boxes?: BoxUncheckedCreateNestedManyWithoutPalletInput
  }

  export type PalletUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPalletStatusFieldUpdateOperationsInput | $Enums.PalletStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    report?: ReportsUpdateOneRequiredWithoutPalletsNestedInput
    boxes?: BoxUpdateManyWithoutPalletNestedInput
  }

  export type PalletUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPalletStatusFieldUpdateOperationsInput | $Enums.PalletStatus
    reportId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    boxes?: BoxUncheckedUpdateManyWithoutPalletNestedInput
  }

  export type PalletCreateManyInput = {
    id?: string
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.PalletStatus
    reportId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PalletUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPalletStatusFieldUpdateOperationsInput | $Enums.PalletStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PalletUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPalletStatusFieldUpdateOperationsInput | $Enums.PalletStatus
    reportId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BoxCreateInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    report: ReportsCreateNestedOneWithoutBoxesInput
    pallet?: PalletCreateNestedOneWithoutBoxesInput
    codes?: CodesCreateNestedManyWithoutBoxInput
  }

  export type BoxUncheckedCreateInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    reportId: string
    palletId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesUncheckedCreateNestedManyWithoutBoxInput
  }

  export type BoxUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    report?: ReportsUpdateOneRequiredWithoutBoxesNestedInput
    pallet?: PalletUpdateOneWithoutBoxesNestedInput
    codes?: CodesUpdateManyWithoutBoxNestedInput
  }

  export type BoxUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    reportId?: StringFieldUpdateOperationsInput | string
    palletId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUncheckedUpdateManyWithoutBoxNestedInput
  }

  export type BoxCreateManyInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    reportId: string
    palletId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BoxUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BoxUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    reportId?: StringFieldUpdateOperationsInput | string
    palletId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContractorCreateInput = {
    id?: string
    code?: string | null
    name?: string | null
    exportFormat?: string | null
    barcodeType?: string | null
    fileNameFormat?: string | null
    lineNumber?: string | null
    contractorEgaisId?: string | null
    shipperEgaisId?: string | null
    shipperName?: string | null
    recipientEgaisId?: string | null
    recipientName?: string | null
    ssccExtension?: string | null
    gs1Code?: string | null
    additionalInfo?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    nomenclatures?: NomenclatureCreateNestedManyWithoutContractorInput
  }

  export type ContractorUncheckedCreateInput = {
    id?: string
    code?: string | null
    name?: string | null
    exportFormat?: string | null
    barcodeType?: string | null
    fileNameFormat?: string | null
    lineNumber?: string | null
    contractorEgaisId?: string | null
    shipperEgaisId?: string | null
    shipperName?: string | null
    recipientEgaisId?: string | null
    recipientName?: string | null
    ssccExtension?: string | null
    gs1Code?: string | null
    additionalInfo?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    nomenclatures?: NomenclatureUncheckedCreateNestedManyWithoutContractorInput
  }

  export type ContractorUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    exportFormat?: NullableStringFieldUpdateOperationsInput | string | null
    barcodeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileNameFormat?: NullableStringFieldUpdateOperationsInput | string | null
    lineNumber?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperName?: NullableStringFieldUpdateOperationsInput | string | null
    recipientEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    ssccExtension?: NullableStringFieldUpdateOperationsInput | string | null
    gs1Code?: NullableStringFieldUpdateOperationsInput | string | null
    additionalInfo?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    nomenclatures?: NomenclatureUpdateManyWithoutContractorNestedInput
  }

  export type ContractorUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    exportFormat?: NullableStringFieldUpdateOperationsInput | string | null
    barcodeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileNameFormat?: NullableStringFieldUpdateOperationsInput | string | null
    lineNumber?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperName?: NullableStringFieldUpdateOperationsInput | string | null
    recipientEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    ssccExtension?: NullableStringFieldUpdateOperationsInput | string | null
    gs1Code?: NullableStringFieldUpdateOperationsInput | string | null
    additionalInfo?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    nomenclatures?: NomenclatureUncheckedUpdateManyWithoutContractorNestedInput
  }

  export type ContractorCreateManyInput = {
    id?: string
    code?: string | null
    name?: string | null
    exportFormat?: string | null
    barcodeType?: string | null
    fileNameFormat?: string | null
    lineNumber?: string | null
    contractorEgaisId?: string | null
    shipperEgaisId?: string | null
    shipperName?: string | null
    recipientEgaisId?: string | null
    recipientName?: string | null
    ssccExtension?: string | null
    gs1Code?: string | null
    additionalInfo?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContractorUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    exportFormat?: NullableStringFieldUpdateOperationsInput | string | null
    barcodeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileNameFormat?: NullableStringFieldUpdateOperationsInput | string | null
    lineNumber?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperName?: NullableStringFieldUpdateOperationsInput | string | null
    recipientEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    ssccExtension?: NullableStringFieldUpdateOperationsInput | string | null
    gs1Code?: NullableStringFieldUpdateOperationsInput | string | null
    additionalInfo?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContractorUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    exportFormat?: NullableStringFieldUpdateOperationsInput | string | null
    barcodeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileNameFormat?: NullableStringFieldUpdateOperationsInput | string | null
    lineNumber?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperName?: NullableStringFieldUpdateOperationsInput | string | null
    recipientEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    ssccExtension?: NullableStringFieldUpdateOperationsInput | string | null
    gs1Code?: NullableStringFieldUpdateOperationsInput | string | null
    additionalInfo?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NomenclatureCreateInput = {
    id?: string
    code?: string | null
    name?: string | null
    displayName?: string | null
    productBarcode?: string | null
    volume?: string | null
    egaisCode?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    externalCode?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    contractor?: ContractorCreateNestedOneWithoutNomenclaturesInput
  }

  export type NomenclatureUncheckedCreateInput = {
    id?: string
    code?: string | null
    name?: string | null
    displayName?: string | null
    productBarcode?: string | null
    volume?: string | null
    egaisCode?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    contractorId?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    externalCode?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NomenclatureUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    egaisCode?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contractor?: ContractorUpdateOneWithoutNomenclaturesNestedInput
  }

  export type NomenclatureUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    egaisCode?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    contractorId?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NomenclatureCreateManyInput = {
    id?: string
    code?: string | null
    name?: string | null
    displayName?: string | null
    productBarcode?: string | null
    volume?: string | null
    egaisCode?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    contractorId?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    externalCode?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NomenclatureUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    egaisCode?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NomenclatureUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    egaisCode?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    contractorId?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusFilter<$PrismaModel> | $Enums.ReportStatus
  }

  export type EnumReportStatusMarkingFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatusMarking | EnumReportStatusMarkingFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatusMarking[] | ListEnumReportStatusMarkingFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatusMarking[] | ListEnumReportStatusMarkingFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusMarkingFilter<$PrismaModel> | $Enums.ReportStatusMarking
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type CodesListRelationFilter = {
    every?: CodesWhereInput
    some?: CodesWhereInput
    none?: CodesWhereInput
  }

  export type PalletListRelationFilter = {
    every?: PalletWhereInput
    some?: PalletWhereInput
    none?: PalletWhereInput
  }

  export type BoxListRelationFilter = {
    every?: BoxWhereInput
    some?: BoxWhereInput
    none?: BoxWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type CodesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PalletOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BoxOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ReportsCountOrderByAggregateInput = {
    id?: SortOrder
    agent?: SortOrder
    gtin?: SortOrder
    bbd?: SortOrder
    batch?: SortOrder
    name?: SortOrder
    description?: SortOrder
    fullName?: SortOrder
    productBarcode?: SortOrder
    volume?: SortOrder
    contractorEgaisId?: SortOrder
    expirationDate?: SortOrder
    alcoholPercent?: SortOrder
    labelBox?: SortOrder
    labelPallet?: SortOrder
    dateManufacture?: SortOrder
    productionPlan?: SortOrder
    orderNumber?: SortOrder
    qualityCertificate?: SortOrder
    piecesPerPackage?: SortOrder
    packagingPerPallet?: SortOrder
    labelsPerBox?: SortOrder
    labelsPerPallet?: SortOrder
    nl?: SortOrder
    adInfo1?: SortOrder
    adInfo2?: SortOrder
    operatingHours?: SortOrder
    db?: SortOrder
    docId?: SortOrder
    status?: SortOrder
    marking?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReportsMaxOrderByAggregateInput = {
    id?: SortOrder
    agent?: SortOrder
    gtin?: SortOrder
    bbd?: SortOrder
    batch?: SortOrder
    name?: SortOrder
    description?: SortOrder
    fullName?: SortOrder
    productBarcode?: SortOrder
    volume?: SortOrder
    contractorEgaisId?: SortOrder
    expirationDate?: SortOrder
    alcoholPercent?: SortOrder
    labelBox?: SortOrder
    labelPallet?: SortOrder
    dateManufacture?: SortOrder
    productionPlan?: SortOrder
    orderNumber?: SortOrder
    qualityCertificate?: SortOrder
    piecesPerPackage?: SortOrder
    packagingPerPallet?: SortOrder
    labelsPerBox?: SortOrder
    labelsPerPallet?: SortOrder
    nl?: SortOrder
    adInfo1?: SortOrder
    adInfo2?: SortOrder
    operatingHours?: SortOrder
    db?: SortOrder
    docId?: SortOrder
    status?: SortOrder
    marking?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReportsMinOrderByAggregateInput = {
    id?: SortOrder
    agent?: SortOrder
    gtin?: SortOrder
    bbd?: SortOrder
    batch?: SortOrder
    name?: SortOrder
    description?: SortOrder
    fullName?: SortOrder
    productBarcode?: SortOrder
    volume?: SortOrder
    contractorEgaisId?: SortOrder
    expirationDate?: SortOrder
    alcoholPercent?: SortOrder
    labelBox?: SortOrder
    labelPallet?: SortOrder
    dateManufacture?: SortOrder
    productionPlan?: SortOrder
    orderNumber?: SortOrder
    qualityCertificate?: SortOrder
    piecesPerPackage?: SortOrder
    packagingPerPallet?: SortOrder
    labelsPerBox?: SortOrder
    labelsPerPallet?: SortOrder
    nl?: SortOrder
    adInfo1?: SortOrder
    adInfo2?: SortOrder
    operatingHours?: SortOrder
    db?: SortOrder
    docId?: SortOrder
    status?: SortOrder
    marking?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusFilter<$PrismaModel>
    _max?: NestedEnumReportStatusFilter<$PrismaModel>
  }

  export type EnumReportStatusMarkingWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatusMarking | EnumReportStatusMarkingFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatusMarking[] | ListEnumReportStatusMarkingFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatusMarking[] | ListEnumReportStatusMarkingFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusMarkingWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatusMarking
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusMarkingFilter<$PrismaModel>
    _max?: NestedEnumReportStatusMarkingFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type EnumCodeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CodeStatus | EnumCodeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCodeStatusFilter<$PrismaModel> | $Enums.CodeStatus
  }

  export type ReportsScalarRelationFilter = {
    is?: ReportsWhereInput
    isNot?: ReportsWhereInput
  }

  export type BoxNullableScalarRelationFilter = {
    is?: BoxWhereInput | null
    isNot?: BoxWhereInput | null
  }

  export type CodesCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    boxNumber?: SortOrder
    boxLabel?: SortOrder
    palletNumber?: SortOrder
    palletLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
    boxId?: SortOrder
  }

  export type CodesAvgOrderByAggregateInput = {
    boxNumber?: SortOrder
    palletNumber?: SortOrder
  }

  export type CodesMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    boxNumber?: SortOrder
    boxLabel?: SortOrder
    palletNumber?: SortOrder
    palletLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
    boxId?: SortOrder
  }

  export type CodesMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    boxNumber?: SortOrder
    boxLabel?: SortOrder
    palletNumber?: SortOrder
    palletLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
    boxId?: SortOrder
  }

  export type CodesSumOrderByAggregateInput = {
    boxNumber?: SortOrder
    palletNumber?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumCodeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CodeStatus | EnumCodeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCodeStatusWithAggregatesFilter<$PrismaModel> | $Enums.CodeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCodeStatusFilter<$PrismaModel>
    _max?: NestedEnumCodeStatusFilter<$PrismaModel>
  }

  export type EnumPalletStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PalletStatus | EnumPalletStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PalletStatus[] | ListEnumPalletStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PalletStatus[] | ListEnumPalletStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPalletStatusFilter<$PrismaModel> | $Enums.PalletStatus
  }

  export type PalletCountOrderByAggregateInput = {
    id?: SortOrder
    palletNumber?: SortOrder
    palletLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PalletAvgOrderByAggregateInput = {
    palletNumber?: SortOrder
  }

  export type PalletMaxOrderByAggregateInput = {
    id?: SortOrder
    palletNumber?: SortOrder
    palletLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PalletMinOrderByAggregateInput = {
    id?: SortOrder
    palletNumber?: SortOrder
    palletLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PalletSumOrderByAggregateInput = {
    palletNumber?: SortOrder
  }

  export type EnumPalletStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PalletStatus | EnumPalletStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PalletStatus[] | ListEnumPalletStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PalletStatus[] | ListEnumPalletStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPalletStatusWithAggregatesFilter<$PrismaModel> | $Enums.PalletStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPalletStatusFilter<$PrismaModel>
    _max?: NestedEnumPalletStatusFilter<$PrismaModel>
  }

  export type EnumBoxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.BoxStatus | EnumBoxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BoxStatus[] | ListEnumBoxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BoxStatus[] | ListEnumBoxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBoxStatusFilter<$PrismaModel> | $Enums.BoxStatus
  }

  export type PalletNullableScalarRelationFilter = {
    is?: PalletWhereInput | null
    isNot?: PalletWhereInput | null
  }

  export type BoxCountOrderByAggregateInput = {
    id?: SortOrder
    boxNumber?: SortOrder
    boxLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
    palletId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoxAvgOrderByAggregateInput = {
    boxNumber?: SortOrder
  }

  export type BoxMaxOrderByAggregateInput = {
    id?: SortOrder
    boxNumber?: SortOrder
    boxLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
    palletId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoxMinOrderByAggregateInput = {
    id?: SortOrder
    boxNumber?: SortOrder
    boxLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
    palletId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoxSumOrderByAggregateInput = {
    boxNumber?: SortOrder
  }

  export type EnumBoxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BoxStatus | EnumBoxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BoxStatus[] | ListEnumBoxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BoxStatus[] | ListEnumBoxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBoxStatusWithAggregatesFilter<$PrismaModel> | $Enums.BoxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBoxStatusFilter<$PrismaModel>
    _max?: NestedEnumBoxStatusFilter<$PrismaModel>
  }

  export type NomenclatureListRelationFilter = {
    every?: NomenclatureWhereInput
    some?: NomenclatureWhereInput
    none?: NomenclatureWhereInput
  }

  export type NomenclatureOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ContractorCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    exportFormat?: SortOrder
    barcodeType?: SortOrder
    fileNameFormat?: SortOrder
    lineNumber?: SortOrder
    contractorEgaisId?: SortOrder
    shipperEgaisId?: SortOrder
    shipperName?: SortOrder
    recipientEgaisId?: SortOrder
    recipientName?: SortOrder
    ssccExtension?: SortOrder
    gs1Code?: SortOrder
    additionalInfo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContractorMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    exportFormat?: SortOrder
    barcodeType?: SortOrder
    fileNameFormat?: SortOrder
    lineNumber?: SortOrder
    contractorEgaisId?: SortOrder
    shipperEgaisId?: SortOrder
    shipperName?: SortOrder
    recipientEgaisId?: SortOrder
    recipientName?: SortOrder
    ssccExtension?: SortOrder
    gs1Code?: SortOrder
    additionalInfo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContractorMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    exportFormat?: SortOrder
    barcodeType?: SortOrder
    fileNameFormat?: SortOrder
    lineNumber?: SortOrder
    contractorEgaisId?: SortOrder
    shipperEgaisId?: SortOrder
    shipperName?: SortOrder
    recipientEgaisId?: SortOrder
    recipientName?: SortOrder
    ssccExtension?: SortOrder
    gs1Code?: SortOrder
    additionalInfo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContractorNullableScalarRelationFilter = {
    is?: ContractorWhereInput | null
    isNot?: ContractorWhereInput | null
  }

  export type NomenclatureCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    displayName?: SortOrder
    productBarcode?: SortOrder
    volume?: SortOrder
    egaisCode?: SortOrder
    expirationDate?: SortOrder
    alcoholPercent?: SortOrder
    contractorId?: SortOrder
    labelBox?: SortOrder
    labelPallet?: SortOrder
    externalCode?: SortOrder
    adInfo1?: SortOrder
    adInfo2?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type NomenclatureMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    displayName?: SortOrder
    productBarcode?: SortOrder
    volume?: SortOrder
    egaisCode?: SortOrder
    expirationDate?: SortOrder
    alcoholPercent?: SortOrder
    contractorId?: SortOrder
    labelBox?: SortOrder
    labelPallet?: SortOrder
    externalCode?: SortOrder
    adInfo1?: SortOrder
    adInfo2?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type NomenclatureMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    displayName?: SortOrder
    productBarcode?: SortOrder
    volume?: SortOrder
    egaisCode?: SortOrder
    expirationDate?: SortOrder
    alcoholPercent?: SortOrder
    contractorId?: SortOrder
    labelBox?: SortOrder
    labelPallet?: SortOrder
    externalCode?: SortOrder
    adInfo1?: SortOrder
    adInfo2?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CodesCreateNestedManyWithoutReportInput = {
    create?: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput> | CodesCreateWithoutReportInput[] | CodesUncheckedCreateWithoutReportInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutReportInput | CodesCreateOrConnectWithoutReportInput[]
    createMany?: CodesCreateManyReportInputEnvelope
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
  }

  export type PalletCreateNestedManyWithoutReportInput = {
    create?: XOR<PalletCreateWithoutReportInput, PalletUncheckedCreateWithoutReportInput> | PalletCreateWithoutReportInput[] | PalletUncheckedCreateWithoutReportInput[]
    connectOrCreate?: PalletCreateOrConnectWithoutReportInput | PalletCreateOrConnectWithoutReportInput[]
    createMany?: PalletCreateManyReportInputEnvelope
    connect?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
  }

  export type BoxCreateNestedManyWithoutReportInput = {
    create?: XOR<BoxCreateWithoutReportInput, BoxUncheckedCreateWithoutReportInput> | BoxCreateWithoutReportInput[] | BoxUncheckedCreateWithoutReportInput[]
    connectOrCreate?: BoxCreateOrConnectWithoutReportInput | BoxCreateOrConnectWithoutReportInput[]
    createMany?: BoxCreateManyReportInputEnvelope
    connect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
  }

  export type CodesUncheckedCreateNestedManyWithoutReportInput = {
    create?: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput> | CodesCreateWithoutReportInput[] | CodesUncheckedCreateWithoutReportInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutReportInput | CodesCreateOrConnectWithoutReportInput[]
    createMany?: CodesCreateManyReportInputEnvelope
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
  }

  export type PalletUncheckedCreateNestedManyWithoutReportInput = {
    create?: XOR<PalletCreateWithoutReportInput, PalletUncheckedCreateWithoutReportInput> | PalletCreateWithoutReportInput[] | PalletUncheckedCreateWithoutReportInput[]
    connectOrCreate?: PalletCreateOrConnectWithoutReportInput | PalletCreateOrConnectWithoutReportInput[]
    createMany?: PalletCreateManyReportInputEnvelope
    connect?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
  }

  export type BoxUncheckedCreateNestedManyWithoutReportInput = {
    create?: XOR<BoxCreateWithoutReportInput, BoxUncheckedCreateWithoutReportInput> | BoxCreateWithoutReportInput[] | BoxUncheckedCreateWithoutReportInput[]
    connectOrCreate?: BoxCreateOrConnectWithoutReportInput | BoxCreateOrConnectWithoutReportInput[]
    createMany?: BoxCreateManyReportInputEnvelope
    connect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumReportStatusFieldUpdateOperationsInput = {
    set?: $Enums.ReportStatus
  }

  export type EnumReportStatusMarkingFieldUpdateOperationsInput = {
    set?: $Enums.ReportStatusMarking
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type CodesUpdateManyWithoutReportNestedInput = {
    create?: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput> | CodesCreateWithoutReportInput[] | CodesUncheckedCreateWithoutReportInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutReportInput | CodesCreateOrConnectWithoutReportInput[]
    upsert?: CodesUpsertWithWhereUniqueWithoutReportInput | CodesUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: CodesCreateManyReportInputEnvelope
    set?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    disconnect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    delete?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    update?: CodesUpdateWithWhereUniqueWithoutReportInput | CodesUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: CodesUpdateManyWithWhereWithoutReportInput | CodesUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: CodesScalarWhereInput | CodesScalarWhereInput[]
  }

  export type PalletUpdateManyWithoutReportNestedInput = {
    create?: XOR<PalletCreateWithoutReportInput, PalletUncheckedCreateWithoutReportInput> | PalletCreateWithoutReportInput[] | PalletUncheckedCreateWithoutReportInput[]
    connectOrCreate?: PalletCreateOrConnectWithoutReportInput | PalletCreateOrConnectWithoutReportInput[]
    upsert?: PalletUpsertWithWhereUniqueWithoutReportInput | PalletUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: PalletCreateManyReportInputEnvelope
    set?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
    disconnect?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
    delete?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
    connect?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
    update?: PalletUpdateWithWhereUniqueWithoutReportInput | PalletUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: PalletUpdateManyWithWhereWithoutReportInput | PalletUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: PalletScalarWhereInput | PalletScalarWhereInput[]
  }

  export type BoxUpdateManyWithoutReportNestedInput = {
    create?: XOR<BoxCreateWithoutReportInput, BoxUncheckedCreateWithoutReportInput> | BoxCreateWithoutReportInput[] | BoxUncheckedCreateWithoutReportInput[]
    connectOrCreate?: BoxCreateOrConnectWithoutReportInput | BoxCreateOrConnectWithoutReportInput[]
    upsert?: BoxUpsertWithWhereUniqueWithoutReportInput | BoxUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: BoxCreateManyReportInputEnvelope
    set?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    disconnect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    delete?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    connect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    update?: BoxUpdateWithWhereUniqueWithoutReportInput | BoxUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: BoxUpdateManyWithWhereWithoutReportInput | BoxUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: BoxScalarWhereInput | BoxScalarWhereInput[]
  }

  export type CodesUncheckedUpdateManyWithoutReportNestedInput = {
    create?: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput> | CodesCreateWithoutReportInput[] | CodesUncheckedCreateWithoutReportInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutReportInput | CodesCreateOrConnectWithoutReportInput[]
    upsert?: CodesUpsertWithWhereUniqueWithoutReportInput | CodesUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: CodesCreateManyReportInputEnvelope
    set?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    disconnect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    delete?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    update?: CodesUpdateWithWhereUniqueWithoutReportInput | CodesUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: CodesUpdateManyWithWhereWithoutReportInput | CodesUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: CodesScalarWhereInput | CodesScalarWhereInput[]
  }

  export type PalletUncheckedUpdateManyWithoutReportNestedInput = {
    create?: XOR<PalletCreateWithoutReportInput, PalletUncheckedCreateWithoutReportInput> | PalletCreateWithoutReportInput[] | PalletUncheckedCreateWithoutReportInput[]
    connectOrCreate?: PalletCreateOrConnectWithoutReportInput | PalletCreateOrConnectWithoutReportInput[]
    upsert?: PalletUpsertWithWhereUniqueWithoutReportInput | PalletUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: PalletCreateManyReportInputEnvelope
    set?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
    disconnect?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
    delete?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
    connect?: PalletWhereUniqueInput | PalletWhereUniqueInput[]
    update?: PalletUpdateWithWhereUniqueWithoutReportInput | PalletUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: PalletUpdateManyWithWhereWithoutReportInput | PalletUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: PalletScalarWhereInput | PalletScalarWhereInput[]
  }

  export type BoxUncheckedUpdateManyWithoutReportNestedInput = {
    create?: XOR<BoxCreateWithoutReportInput, BoxUncheckedCreateWithoutReportInput> | BoxCreateWithoutReportInput[] | BoxUncheckedCreateWithoutReportInput[]
    connectOrCreate?: BoxCreateOrConnectWithoutReportInput | BoxCreateOrConnectWithoutReportInput[]
    upsert?: BoxUpsertWithWhereUniqueWithoutReportInput | BoxUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: BoxCreateManyReportInputEnvelope
    set?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    disconnect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    delete?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    connect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    update?: BoxUpdateWithWhereUniqueWithoutReportInput | BoxUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: BoxUpdateManyWithWhereWithoutReportInput | BoxUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: BoxScalarWhereInput | BoxScalarWhereInput[]
  }

  export type ReportsCreateNestedOneWithoutCodesInput = {
    create?: XOR<ReportsCreateWithoutCodesInput, ReportsUncheckedCreateWithoutCodesInput>
    connectOrCreate?: ReportsCreateOrConnectWithoutCodesInput
    connect?: ReportsWhereUniqueInput
  }

  export type BoxCreateNestedOneWithoutCodesInput = {
    create?: XOR<BoxCreateWithoutCodesInput, BoxUncheckedCreateWithoutCodesInput>
    connectOrCreate?: BoxCreateOrConnectWithoutCodesInput
    connect?: BoxWhereUniqueInput
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumCodeStatusFieldUpdateOperationsInput = {
    set?: $Enums.CodeStatus
  }

  export type ReportsUpdateOneRequiredWithoutCodesNestedInput = {
    create?: XOR<ReportsCreateWithoutCodesInput, ReportsUncheckedCreateWithoutCodesInput>
    connectOrCreate?: ReportsCreateOrConnectWithoutCodesInput
    upsert?: ReportsUpsertWithoutCodesInput
    connect?: ReportsWhereUniqueInput
    update?: XOR<XOR<ReportsUpdateToOneWithWhereWithoutCodesInput, ReportsUpdateWithoutCodesInput>, ReportsUncheckedUpdateWithoutCodesInput>
  }

  export type BoxUpdateOneWithoutCodesNestedInput = {
    create?: XOR<BoxCreateWithoutCodesInput, BoxUncheckedCreateWithoutCodesInput>
    connectOrCreate?: BoxCreateOrConnectWithoutCodesInput
    upsert?: BoxUpsertWithoutCodesInput
    disconnect?: BoxWhereInput | boolean
    delete?: BoxWhereInput | boolean
    connect?: BoxWhereUniqueInput
    update?: XOR<XOR<BoxUpdateToOneWithWhereWithoutCodesInput, BoxUpdateWithoutCodesInput>, BoxUncheckedUpdateWithoutCodesInput>
  }

  export type ReportsCreateNestedOneWithoutPalletsInput = {
    create?: XOR<ReportsCreateWithoutPalletsInput, ReportsUncheckedCreateWithoutPalletsInput>
    connectOrCreate?: ReportsCreateOrConnectWithoutPalletsInput
    connect?: ReportsWhereUniqueInput
  }

  export type BoxCreateNestedManyWithoutPalletInput = {
    create?: XOR<BoxCreateWithoutPalletInput, BoxUncheckedCreateWithoutPalletInput> | BoxCreateWithoutPalletInput[] | BoxUncheckedCreateWithoutPalletInput[]
    connectOrCreate?: BoxCreateOrConnectWithoutPalletInput | BoxCreateOrConnectWithoutPalletInput[]
    createMany?: BoxCreateManyPalletInputEnvelope
    connect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
  }

  export type BoxUncheckedCreateNestedManyWithoutPalletInput = {
    create?: XOR<BoxCreateWithoutPalletInput, BoxUncheckedCreateWithoutPalletInput> | BoxCreateWithoutPalletInput[] | BoxUncheckedCreateWithoutPalletInput[]
    connectOrCreate?: BoxCreateOrConnectWithoutPalletInput | BoxCreateOrConnectWithoutPalletInput[]
    createMany?: BoxCreateManyPalletInputEnvelope
    connect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
  }

  export type EnumPalletStatusFieldUpdateOperationsInput = {
    set?: $Enums.PalletStatus
  }

  export type ReportsUpdateOneRequiredWithoutPalletsNestedInput = {
    create?: XOR<ReportsCreateWithoutPalletsInput, ReportsUncheckedCreateWithoutPalletsInput>
    connectOrCreate?: ReportsCreateOrConnectWithoutPalletsInput
    upsert?: ReportsUpsertWithoutPalletsInput
    connect?: ReportsWhereUniqueInput
    update?: XOR<XOR<ReportsUpdateToOneWithWhereWithoutPalletsInput, ReportsUpdateWithoutPalletsInput>, ReportsUncheckedUpdateWithoutPalletsInput>
  }

  export type BoxUpdateManyWithoutPalletNestedInput = {
    create?: XOR<BoxCreateWithoutPalletInput, BoxUncheckedCreateWithoutPalletInput> | BoxCreateWithoutPalletInput[] | BoxUncheckedCreateWithoutPalletInput[]
    connectOrCreate?: BoxCreateOrConnectWithoutPalletInput | BoxCreateOrConnectWithoutPalletInput[]
    upsert?: BoxUpsertWithWhereUniqueWithoutPalletInput | BoxUpsertWithWhereUniqueWithoutPalletInput[]
    createMany?: BoxCreateManyPalletInputEnvelope
    set?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    disconnect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    delete?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    connect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    update?: BoxUpdateWithWhereUniqueWithoutPalletInput | BoxUpdateWithWhereUniqueWithoutPalletInput[]
    updateMany?: BoxUpdateManyWithWhereWithoutPalletInput | BoxUpdateManyWithWhereWithoutPalletInput[]
    deleteMany?: BoxScalarWhereInput | BoxScalarWhereInput[]
  }

  export type BoxUncheckedUpdateManyWithoutPalletNestedInput = {
    create?: XOR<BoxCreateWithoutPalletInput, BoxUncheckedCreateWithoutPalletInput> | BoxCreateWithoutPalletInput[] | BoxUncheckedCreateWithoutPalletInput[]
    connectOrCreate?: BoxCreateOrConnectWithoutPalletInput | BoxCreateOrConnectWithoutPalletInput[]
    upsert?: BoxUpsertWithWhereUniqueWithoutPalletInput | BoxUpsertWithWhereUniqueWithoutPalletInput[]
    createMany?: BoxCreateManyPalletInputEnvelope
    set?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    disconnect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    delete?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    connect?: BoxWhereUniqueInput | BoxWhereUniqueInput[]
    update?: BoxUpdateWithWhereUniqueWithoutPalletInput | BoxUpdateWithWhereUniqueWithoutPalletInput[]
    updateMany?: BoxUpdateManyWithWhereWithoutPalletInput | BoxUpdateManyWithWhereWithoutPalletInput[]
    deleteMany?: BoxScalarWhereInput | BoxScalarWhereInput[]
  }

  export type ReportsCreateNestedOneWithoutBoxesInput = {
    create?: XOR<ReportsCreateWithoutBoxesInput, ReportsUncheckedCreateWithoutBoxesInput>
    connectOrCreate?: ReportsCreateOrConnectWithoutBoxesInput
    connect?: ReportsWhereUniqueInput
  }

  export type PalletCreateNestedOneWithoutBoxesInput = {
    create?: XOR<PalletCreateWithoutBoxesInput, PalletUncheckedCreateWithoutBoxesInput>
    connectOrCreate?: PalletCreateOrConnectWithoutBoxesInput
    connect?: PalletWhereUniqueInput
  }

  export type CodesCreateNestedManyWithoutBoxInput = {
    create?: XOR<CodesCreateWithoutBoxInput, CodesUncheckedCreateWithoutBoxInput> | CodesCreateWithoutBoxInput[] | CodesUncheckedCreateWithoutBoxInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutBoxInput | CodesCreateOrConnectWithoutBoxInput[]
    createMany?: CodesCreateManyBoxInputEnvelope
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
  }

  export type CodesUncheckedCreateNestedManyWithoutBoxInput = {
    create?: XOR<CodesCreateWithoutBoxInput, CodesUncheckedCreateWithoutBoxInput> | CodesCreateWithoutBoxInput[] | CodesUncheckedCreateWithoutBoxInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutBoxInput | CodesCreateOrConnectWithoutBoxInput[]
    createMany?: CodesCreateManyBoxInputEnvelope
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
  }

  export type EnumBoxStatusFieldUpdateOperationsInput = {
    set?: $Enums.BoxStatus
  }

  export type ReportsUpdateOneRequiredWithoutBoxesNestedInput = {
    create?: XOR<ReportsCreateWithoutBoxesInput, ReportsUncheckedCreateWithoutBoxesInput>
    connectOrCreate?: ReportsCreateOrConnectWithoutBoxesInput
    upsert?: ReportsUpsertWithoutBoxesInput
    connect?: ReportsWhereUniqueInput
    update?: XOR<XOR<ReportsUpdateToOneWithWhereWithoutBoxesInput, ReportsUpdateWithoutBoxesInput>, ReportsUncheckedUpdateWithoutBoxesInput>
  }

  export type PalletUpdateOneWithoutBoxesNestedInput = {
    create?: XOR<PalletCreateWithoutBoxesInput, PalletUncheckedCreateWithoutBoxesInput>
    connectOrCreate?: PalletCreateOrConnectWithoutBoxesInput
    upsert?: PalletUpsertWithoutBoxesInput
    disconnect?: PalletWhereInput | boolean
    delete?: PalletWhereInput | boolean
    connect?: PalletWhereUniqueInput
    update?: XOR<XOR<PalletUpdateToOneWithWhereWithoutBoxesInput, PalletUpdateWithoutBoxesInput>, PalletUncheckedUpdateWithoutBoxesInput>
  }

  export type CodesUpdateManyWithoutBoxNestedInput = {
    create?: XOR<CodesCreateWithoutBoxInput, CodesUncheckedCreateWithoutBoxInput> | CodesCreateWithoutBoxInput[] | CodesUncheckedCreateWithoutBoxInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutBoxInput | CodesCreateOrConnectWithoutBoxInput[]
    upsert?: CodesUpsertWithWhereUniqueWithoutBoxInput | CodesUpsertWithWhereUniqueWithoutBoxInput[]
    createMany?: CodesCreateManyBoxInputEnvelope
    set?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    disconnect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    delete?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    update?: CodesUpdateWithWhereUniqueWithoutBoxInput | CodesUpdateWithWhereUniqueWithoutBoxInput[]
    updateMany?: CodesUpdateManyWithWhereWithoutBoxInput | CodesUpdateManyWithWhereWithoutBoxInput[]
    deleteMany?: CodesScalarWhereInput | CodesScalarWhereInput[]
  }

  export type CodesUncheckedUpdateManyWithoutBoxNestedInput = {
    create?: XOR<CodesCreateWithoutBoxInput, CodesUncheckedCreateWithoutBoxInput> | CodesCreateWithoutBoxInput[] | CodesUncheckedCreateWithoutBoxInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutBoxInput | CodesCreateOrConnectWithoutBoxInput[]
    upsert?: CodesUpsertWithWhereUniqueWithoutBoxInput | CodesUpsertWithWhereUniqueWithoutBoxInput[]
    createMany?: CodesCreateManyBoxInputEnvelope
    set?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    disconnect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    delete?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    update?: CodesUpdateWithWhereUniqueWithoutBoxInput | CodesUpdateWithWhereUniqueWithoutBoxInput[]
    updateMany?: CodesUpdateManyWithWhereWithoutBoxInput | CodesUpdateManyWithWhereWithoutBoxInput[]
    deleteMany?: CodesScalarWhereInput | CodesScalarWhereInput[]
  }

  export type NomenclatureCreateNestedManyWithoutContractorInput = {
    create?: XOR<NomenclatureCreateWithoutContractorInput, NomenclatureUncheckedCreateWithoutContractorInput> | NomenclatureCreateWithoutContractorInput[] | NomenclatureUncheckedCreateWithoutContractorInput[]
    connectOrCreate?: NomenclatureCreateOrConnectWithoutContractorInput | NomenclatureCreateOrConnectWithoutContractorInput[]
    createMany?: NomenclatureCreateManyContractorInputEnvelope
    connect?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
  }

  export type NomenclatureUncheckedCreateNestedManyWithoutContractorInput = {
    create?: XOR<NomenclatureCreateWithoutContractorInput, NomenclatureUncheckedCreateWithoutContractorInput> | NomenclatureCreateWithoutContractorInput[] | NomenclatureUncheckedCreateWithoutContractorInput[]
    connectOrCreate?: NomenclatureCreateOrConnectWithoutContractorInput | NomenclatureCreateOrConnectWithoutContractorInput[]
    createMany?: NomenclatureCreateManyContractorInputEnvelope
    connect?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
  }

  export type NomenclatureUpdateManyWithoutContractorNestedInput = {
    create?: XOR<NomenclatureCreateWithoutContractorInput, NomenclatureUncheckedCreateWithoutContractorInput> | NomenclatureCreateWithoutContractorInput[] | NomenclatureUncheckedCreateWithoutContractorInput[]
    connectOrCreate?: NomenclatureCreateOrConnectWithoutContractorInput | NomenclatureCreateOrConnectWithoutContractorInput[]
    upsert?: NomenclatureUpsertWithWhereUniqueWithoutContractorInput | NomenclatureUpsertWithWhereUniqueWithoutContractorInput[]
    createMany?: NomenclatureCreateManyContractorInputEnvelope
    set?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
    disconnect?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
    delete?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
    connect?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
    update?: NomenclatureUpdateWithWhereUniqueWithoutContractorInput | NomenclatureUpdateWithWhereUniqueWithoutContractorInput[]
    updateMany?: NomenclatureUpdateManyWithWhereWithoutContractorInput | NomenclatureUpdateManyWithWhereWithoutContractorInput[]
    deleteMany?: NomenclatureScalarWhereInput | NomenclatureScalarWhereInput[]
  }

  export type NomenclatureUncheckedUpdateManyWithoutContractorNestedInput = {
    create?: XOR<NomenclatureCreateWithoutContractorInput, NomenclatureUncheckedCreateWithoutContractorInput> | NomenclatureCreateWithoutContractorInput[] | NomenclatureUncheckedCreateWithoutContractorInput[]
    connectOrCreate?: NomenclatureCreateOrConnectWithoutContractorInput | NomenclatureCreateOrConnectWithoutContractorInput[]
    upsert?: NomenclatureUpsertWithWhereUniqueWithoutContractorInput | NomenclatureUpsertWithWhereUniqueWithoutContractorInput[]
    createMany?: NomenclatureCreateManyContractorInputEnvelope
    set?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
    disconnect?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
    delete?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
    connect?: NomenclatureWhereUniqueInput | NomenclatureWhereUniqueInput[]
    update?: NomenclatureUpdateWithWhereUniqueWithoutContractorInput | NomenclatureUpdateWithWhereUniqueWithoutContractorInput[]
    updateMany?: NomenclatureUpdateManyWithWhereWithoutContractorInput | NomenclatureUpdateManyWithWhereWithoutContractorInput[]
    deleteMany?: NomenclatureScalarWhereInput | NomenclatureScalarWhereInput[]
  }

  export type ContractorCreateNestedOneWithoutNomenclaturesInput = {
    create?: XOR<ContractorCreateWithoutNomenclaturesInput, ContractorUncheckedCreateWithoutNomenclaturesInput>
    connectOrCreate?: ContractorCreateOrConnectWithoutNomenclaturesInput
    connect?: ContractorWhereUniqueInput
  }

  export type ContractorUpdateOneWithoutNomenclaturesNestedInput = {
    create?: XOR<ContractorCreateWithoutNomenclaturesInput, ContractorUncheckedCreateWithoutNomenclaturesInput>
    connectOrCreate?: ContractorCreateOrConnectWithoutNomenclaturesInput
    upsert?: ContractorUpsertWithoutNomenclaturesInput
    disconnect?: ContractorWhereInput | boolean
    delete?: ContractorWhereInput | boolean
    connect?: ContractorWhereUniqueInput
    update?: XOR<XOR<ContractorUpdateToOneWithWhereWithoutNomenclaturesInput, ContractorUpdateWithoutNomenclaturesInput>, ContractorUncheckedUpdateWithoutNomenclaturesInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusFilter<$PrismaModel> | $Enums.ReportStatus
  }

  export type NestedEnumReportStatusMarkingFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatusMarking | EnumReportStatusMarkingFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatusMarking[] | ListEnumReportStatusMarkingFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatusMarking[] | ListEnumReportStatusMarkingFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusMarkingFilter<$PrismaModel> | $Enums.ReportStatusMarking
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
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
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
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
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusFilter<$PrismaModel>
    _max?: NestedEnumReportStatusFilter<$PrismaModel>
  }

  export type NestedEnumReportStatusMarkingWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatusMarking | EnumReportStatusMarkingFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatusMarking[] | ListEnumReportStatusMarkingFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatusMarking[] | ListEnumReportStatusMarkingFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusMarkingWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatusMarking
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusMarkingFilter<$PrismaModel>
    _max?: NestedEnumReportStatusMarkingFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumCodeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CodeStatus | EnumCodeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCodeStatusFilter<$PrismaModel> | $Enums.CodeStatus
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumCodeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CodeStatus | EnumCodeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCodeStatusWithAggregatesFilter<$PrismaModel> | $Enums.CodeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCodeStatusFilter<$PrismaModel>
    _max?: NestedEnumCodeStatusFilter<$PrismaModel>
  }

  export type NestedEnumPalletStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PalletStatus | EnumPalletStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PalletStatus[] | ListEnumPalletStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PalletStatus[] | ListEnumPalletStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPalletStatusFilter<$PrismaModel> | $Enums.PalletStatus
  }

  export type NestedEnumPalletStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PalletStatus | EnumPalletStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PalletStatus[] | ListEnumPalletStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PalletStatus[] | ListEnumPalletStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPalletStatusWithAggregatesFilter<$PrismaModel> | $Enums.PalletStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPalletStatusFilter<$PrismaModel>
    _max?: NestedEnumPalletStatusFilter<$PrismaModel>
  }

  export type NestedEnumBoxStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.BoxStatus | EnumBoxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BoxStatus[] | ListEnumBoxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BoxStatus[] | ListEnumBoxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBoxStatusFilter<$PrismaModel> | $Enums.BoxStatus
  }

  export type NestedEnumBoxStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BoxStatus | EnumBoxStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BoxStatus[] | ListEnumBoxStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BoxStatus[] | ListEnumBoxStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBoxStatusWithAggregatesFilter<$PrismaModel> | $Enums.BoxStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBoxStatusFilter<$PrismaModel>
    _max?: NestedEnumBoxStatusFilter<$PrismaModel>
  }

  export type CodesCreateWithoutReportInput = {
    id?: string
    code: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    box?: BoxCreateNestedOneWithoutCodesInput
  }

  export type CodesUncheckedCreateWithoutReportInput = {
    id?: string
    code: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    boxId?: string | null
  }

  export type CodesCreateOrConnectWithoutReportInput = {
    where: CodesWhereUniqueInput
    create: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput>
  }

  export type CodesCreateManyReportInputEnvelope = {
    data: CodesCreateManyReportInput | CodesCreateManyReportInput[]
    skipDuplicates?: boolean
  }

  export type PalletCreateWithoutReportInput = {
    id?: string
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.PalletStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    boxes?: BoxCreateNestedManyWithoutPalletInput
  }

  export type PalletUncheckedCreateWithoutReportInput = {
    id?: string
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.PalletStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    boxes?: BoxUncheckedCreateNestedManyWithoutPalletInput
  }

  export type PalletCreateOrConnectWithoutReportInput = {
    where: PalletWhereUniqueInput
    create: XOR<PalletCreateWithoutReportInput, PalletUncheckedCreateWithoutReportInput>
  }

  export type PalletCreateManyReportInputEnvelope = {
    data: PalletCreateManyReportInput | PalletCreateManyReportInput[]
    skipDuplicates?: boolean
  }

  export type BoxCreateWithoutReportInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    pallet?: PalletCreateNestedOneWithoutBoxesInput
    codes?: CodesCreateNestedManyWithoutBoxInput
  }

  export type BoxUncheckedCreateWithoutReportInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    palletId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesUncheckedCreateNestedManyWithoutBoxInput
  }

  export type BoxCreateOrConnectWithoutReportInput = {
    where: BoxWhereUniqueInput
    create: XOR<BoxCreateWithoutReportInput, BoxUncheckedCreateWithoutReportInput>
  }

  export type BoxCreateManyReportInputEnvelope = {
    data: BoxCreateManyReportInput | BoxCreateManyReportInput[]
    skipDuplicates?: boolean
  }

  export type CodesUpsertWithWhereUniqueWithoutReportInput = {
    where: CodesWhereUniqueInput
    update: XOR<CodesUpdateWithoutReportInput, CodesUncheckedUpdateWithoutReportInput>
    create: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput>
  }

  export type CodesUpdateWithWhereUniqueWithoutReportInput = {
    where: CodesWhereUniqueInput
    data: XOR<CodesUpdateWithoutReportInput, CodesUncheckedUpdateWithoutReportInput>
  }

  export type CodesUpdateManyWithWhereWithoutReportInput = {
    where: CodesScalarWhereInput
    data: XOR<CodesUpdateManyMutationInput, CodesUncheckedUpdateManyWithoutReportInput>
  }

  export type CodesScalarWhereInput = {
    AND?: CodesScalarWhereInput | CodesScalarWhereInput[]
    OR?: CodesScalarWhereInput[]
    NOT?: CodesScalarWhereInput | CodesScalarWhereInput[]
    id?: StringFilter<"Codes"> | string
    code?: StringFilter<"Codes"> | string
    boxNumber?: IntNullableFilter<"Codes"> | number | null
    boxLabel?: StringNullableFilter<"Codes"> | string | null
    palletNumber?: IntNullableFilter<"Codes"> | number | null
    palletLabel?: StringNullableFilter<"Codes"> | string | null
    status?: EnumCodeStatusFilter<"Codes"> | $Enums.CodeStatus
    reportId?: StringFilter<"Codes"> | string
    boxId?: StringNullableFilter<"Codes"> | string | null
  }

  export type PalletUpsertWithWhereUniqueWithoutReportInput = {
    where: PalletWhereUniqueInput
    update: XOR<PalletUpdateWithoutReportInput, PalletUncheckedUpdateWithoutReportInput>
    create: XOR<PalletCreateWithoutReportInput, PalletUncheckedCreateWithoutReportInput>
  }

  export type PalletUpdateWithWhereUniqueWithoutReportInput = {
    where: PalletWhereUniqueInput
    data: XOR<PalletUpdateWithoutReportInput, PalletUncheckedUpdateWithoutReportInput>
  }

  export type PalletUpdateManyWithWhereWithoutReportInput = {
    where: PalletScalarWhereInput
    data: XOR<PalletUpdateManyMutationInput, PalletUncheckedUpdateManyWithoutReportInput>
  }

  export type PalletScalarWhereInput = {
    AND?: PalletScalarWhereInput | PalletScalarWhereInput[]
    OR?: PalletScalarWhereInput[]
    NOT?: PalletScalarWhereInput | PalletScalarWhereInput[]
    id?: StringFilter<"Pallet"> | string
    palletNumber?: IntNullableFilter<"Pallet"> | number | null
    palletLabel?: StringNullableFilter<"Pallet"> | string | null
    status?: EnumPalletStatusFilter<"Pallet"> | $Enums.PalletStatus
    reportId?: StringFilter<"Pallet"> | string
    createdAt?: DateTimeFilter<"Pallet"> | Date | string
    updatedAt?: DateTimeFilter<"Pallet"> | Date | string
  }

  export type BoxUpsertWithWhereUniqueWithoutReportInput = {
    where: BoxWhereUniqueInput
    update: XOR<BoxUpdateWithoutReportInput, BoxUncheckedUpdateWithoutReportInput>
    create: XOR<BoxCreateWithoutReportInput, BoxUncheckedCreateWithoutReportInput>
  }

  export type BoxUpdateWithWhereUniqueWithoutReportInput = {
    where: BoxWhereUniqueInput
    data: XOR<BoxUpdateWithoutReportInput, BoxUncheckedUpdateWithoutReportInput>
  }

  export type BoxUpdateManyWithWhereWithoutReportInput = {
    where: BoxScalarWhereInput
    data: XOR<BoxUpdateManyMutationInput, BoxUncheckedUpdateManyWithoutReportInput>
  }

  export type BoxScalarWhereInput = {
    AND?: BoxScalarWhereInput | BoxScalarWhereInput[]
    OR?: BoxScalarWhereInput[]
    NOT?: BoxScalarWhereInput | BoxScalarWhereInput[]
    id?: StringFilter<"Box"> | string
    boxNumber?: IntNullableFilter<"Box"> | number | null
    boxLabel?: StringNullableFilter<"Box"> | string | null
    status?: EnumBoxStatusFilter<"Box"> | $Enums.BoxStatus
    reportId?: StringFilter<"Box"> | string
    palletId?: StringNullableFilter<"Box"> | string | null
    createdAt?: DateTimeFilter<"Box"> | Date | string
    updatedAt?: DateTimeFilter<"Box"> | Date | string
  }

  export type ReportsCreateWithoutCodesInput = {
    id?: string
    agent?: string | null
    gtin: string
    bbd: string
    batch?: string | null
    name?: string | null
    description?: string | null
    fullName?: string | null
    productBarcode?: string | null
    volume?: string | null
    contractorEgaisId?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    dateManufacture?: string | null
    productionPlan?: string | null
    orderNumber?: string | null
    qualityCertificate?: string | null
    piecesPerPackage?: string | null
    packagingPerPallet?: string | null
    labelsPerBox?: string | null
    labelsPerPallet?: string | null
    nl?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    operatingHours?: string | null
    db?: string | null
    docId?: string | null
    status?: $Enums.ReportStatus
    marking?: $Enums.ReportStatusMarking
    createdAt?: Date | string
    updatedAt?: Date | string
    pallets?: PalletCreateNestedManyWithoutReportInput
    boxes?: BoxCreateNestedManyWithoutReportInput
  }

  export type ReportsUncheckedCreateWithoutCodesInput = {
    id?: string
    agent?: string | null
    gtin: string
    bbd: string
    batch?: string | null
    name?: string | null
    description?: string | null
    fullName?: string | null
    productBarcode?: string | null
    volume?: string | null
    contractorEgaisId?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    dateManufacture?: string | null
    productionPlan?: string | null
    orderNumber?: string | null
    qualityCertificate?: string | null
    piecesPerPackage?: string | null
    packagingPerPallet?: string | null
    labelsPerBox?: string | null
    labelsPerPallet?: string | null
    nl?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    operatingHours?: string | null
    db?: string | null
    docId?: string | null
    status?: $Enums.ReportStatus
    marking?: $Enums.ReportStatusMarking
    createdAt?: Date | string
    updatedAt?: Date | string
    pallets?: PalletUncheckedCreateNestedManyWithoutReportInput
    boxes?: BoxUncheckedCreateNestedManyWithoutReportInput
  }

  export type ReportsCreateOrConnectWithoutCodesInput = {
    where: ReportsWhereUniqueInput
    create: XOR<ReportsCreateWithoutCodesInput, ReportsUncheckedCreateWithoutCodesInput>
  }

  export type BoxCreateWithoutCodesInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    report: ReportsCreateNestedOneWithoutBoxesInput
    pallet?: PalletCreateNestedOneWithoutBoxesInput
  }

  export type BoxUncheckedCreateWithoutCodesInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    reportId: string
    palletId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BoxCreateOrConnectWithoutCodesInput = {
    where: BoxWhereUniqueInput
    create: XOR<BoxCreateWithoutCodesInput, BoxUncheckedCreateWithoutCodesInput>
  }

  export type ReportsUpsertWithoutCodesInput = {
    update: XOR<ReportsUpdateWithoutCodesInput, ReportsUncheckedUpdateWithoutCodesInput>
    create: XOR<ReportsCreateWithoutCodesInput, ReportsUncheckedCreateWithoutCodesInput>
    where?: ReportsWhereInput
  }

  export type ReportsUpdateToOneWithWhereWithoutCodesInput = {
    where?: ReportsWhereInput
    data: XOR<ReportsUpdateWithoutCodesInput, ReportsUncheckedUpdateWithoutCodesInput>
  }

  export type ReportsUpdateWithoutCodesInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    pallets?: PalletUpdateManyWithoutReportNestedInput
    boxes?: BoxUpdateManyWithoutReportNestedInput
  }

  export type ReportsUncheckedUpdateWithoutCodesInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    pallets?: PalletUncheckedUpdateManyWithoutReportNestedInput
    boxes?: BoxUncheckedUpdateManyWithoutReportNestedInput
  }

  export type BoxUpsertWithoutCodesInput = {
    update: XOR<BoxUpdateWithoutCodesInput, BoxUncheckedUpdateWithoutCodesInput>
    create: XOR<BoxCreateWithoutCodesInput, BoxUncheckedCreateWithoutCodesInput>
    where?: BoxWhereInput
  }

  export type BoxUpdateToOneWithWhereWithoutCodesInput = {
    where?: BoxWhereInput
    data: XOR<BoxUpdateWithoutCodesInput, BoxUncheckedUpdateWithoutCodesInput>
  }

  export type BoxUpdateWithoutCodesInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    report?: ReportsUpdateOneRequiredWithoutBoxesNestedInput
    pallet?: PalletUpdateOneWithoutBoxesNestedInput
  }

  export type BoxUncheckedUpdateWithoutCodesInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    reportId?: StringFieldUpdateOperationsInput | string
    palletId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportsCreateWithoutPalletsInput = {
    id?: string
    agent?: string | null
    gtin: string
    bbd: string
    batch?: string | null
    name?: string | null
    description?: string | null
    fullName?: string | null
    productBarcode?: string | null
    volume?: string | null
    contractorEgaisId?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    dateManufacture?: string | null
    productionPlan?: string | null
    orderNumber?: string | null
    qualityCertificate?: string | null
    piecesPerPackage?: string | null
    packagingPerPallet?: string | null
    labelsPerBox?: string | null
    labelsPerPallet?: string | null
    nl?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    operatingHours?: string | null
    db?: string | null
    docId?: string | null
    status?: $Enums.ReportStatus
    marking?: $Enums.ReportStatusMarking
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesCreateNestedManyWithoutReportInput
    boxes?: BoxCreateNestedManyWithoutReportInput
  }

  export type ReportsUncheckedCreateWithoutPalletsInput = {
    id?: string
    agent?: string | null
    gtin: string
    bbd: string
    batch?: string | null
    name?: string | null
    description?: string | null
    fullName?: string | null
    productBarcode?: string | null
    volume?: string | null
    contractorEgaisId?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    dateManufacture?: string | null
    productionPlan?: string | null
    orderNumber?: string | null
    qualityCertificate?: string | null
    piecesPerPackage?: string | null
    packagingPerPallet?: string | null
    labelsPerBox?: string | null
    labelsPerPallet?: string | null
    nl?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    operatingHours?: string | null
    db?: string | null
    docId?: string | null
    status?: $Enums.ReportStatus
    marking?: $Enums.ReportStatusMarking
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesUncheckedCreateNestedManyWithoutReportInput
    boxes?: BoxUncheckedCreateNestedManyWithoutReportInput
  }

  export type ReportsCreateOrConnectWithoutPalletsInput = {
    where: ReportsWhereUniqueInput
    create: XOR<ReportsCreateWithoutPalletsInput, ReportsUncheckedCreateWithoutPalletsInput>
  }

  export type BoxCreateWithoutPalletInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    report: ReportsCreateNestedOneWithoutBoxesInput
    codes?: CodesCreateNestedManyWithoutBoxInput
  }

  export type BoxUncheckedCreateWithoutPalletInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    reportId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesUncheckedCreateNestedManyWithoutBoxInput
  }

  export type BoxCreateOrConnectWithoutPalletInput = {
    where: BoxWhereUniqueInput
    create: XOR<BoxCreateWithoutPalletInput, BoxUncheckedCreateWithoutPalletInput>
  }

  export type BoxCreateManyPalletInputEnvelope = {
    data: BoxCreateManyPalletInput | BoxCreateManyPalletInput[]
    skipDuplicates?: boolean
  }

  export type ReportsUpsertWithoutPalletsInput = {
    update: XOR<ReportsUpdateWithoutPalletsInput, ReportsUncheckedUpdateWithoutPalletsInput>
    create: XOR<ReportsCreateWithoutPalletsInput, ReportsUncheckedCreateWithoutPalletsInput>
    where?: ReportsWhereInput
  }

  export type ReportsUpdateToOneWithWhereWithoutPalletsInput = {
    where?: ReportsWhereInput
    data: XOR<ReportsUpdateWithoutPalletsInput, ReportsUncheckedUpdateWithoutPalletsInput>
  }

  export type ReportsUpdateWithoutPalletsInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUpdateManyWithoutReportNestedInput
    boxes?: BoxUpdateManyWithoutReportNestedInput
  }

  export type ReportsUncheckedUpdateWithoutPalletsInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUncheckedUpdateManyWithoutReportNestedInput
    boxes?: BoxUncheckedUpdateManyWithoutReportNestedInput
  }

  export type BoxUpsertWithWhereUniqueWithoutPalletInput = {
    where: BoxWhereUniqueInput
    update: XOR<BoxUpdateWithoutPalletInput, BoxUncheckedUpdateWithoutPalletInput>
    create: XOR<BoxCreateWithoutPalletInput, BoxUncheckedCreateWithoutPalletInput>
  }

  export type BoxUpdateWithWhereUniqueWithoutPalletInput = {
    where: BoxWhereUniqueInput
    data: XOR<BoxUpdateWithoutPalletInput, BoxUncheckedUpdateWithoutPalletInput>
  }

  export type BoxUpdateManyWithWhereWithoutPalletInput = {
    where: BoxScalarWhereInput
    data: XOR<BoxUpdateManyMutationInput, BoxUncheckedUpdateManyWithoutPalletInput>
  }

  export type ReportsCreateWithoutBoxesInput = {
    id?: string
    agent?: string | null
    gtin: string
    bbd: string
    batch?: string | null
    name?: string | null
    description?: string | null
    fullName?: string | null
    productBarcode?: string | null
    volume?: string | null
    contractorEgaisId?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    dateManufacture?: string | null
    productionPlan?: string | null
    orderNumber?: string | null
    qualityCertificate?: string | null
    piecesPerPackage?: string | null
    packagingPerPallet?: string | null
    labelsPerBox?: string | null
    labelsPerPallet?: string | null
    nl?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    operatingHours?: string | null
    db?: string | null
    docId?: string | null
    status?: $Enums.ReportStatus
    marking?: $Enums.ReportStatusMarking
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesCreateNestedManyWithoutReportInput
    pallets?: PalletCreateNestedManyWithoutReportInput
  }

  export type ReportsUncheckedCreateWithoutBoxesInput = {
    id?: string
    agent?: string | null
    gtin: string
    bbd: string
    batch?: string | null
    name?: string | null
    description?: string | null
    fullName?: string | null
    productBarcode?: string | null
    volume?: string | null
    contractorEgaisId?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    dateManufacture?: string | null
    productionPlan?: string | null
    orderNumber?: string | null
    qualityCertificate?: string | null
    piecesPerPackage?: string | null
    packagingPerPallet?: string | null
    labelsPerBox?: string | null
    labelsPerPallet?: string | null
    nl?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    operatingHours?: string | null
    db?: string | null
    docId?: string | null
    status?: $Enums.ReportStatus
    marking?: $Enums.ReportStatusMarking
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesUncheckedCreateNestedManyWithoutReportInput
    pallets?: PalletUncheckedCreateNestedManyWithoutReportInput
  }

  export type ReportsCreateOrConnectWithoutBoxesInput = {
    where: ReportsWhereUniqueInput
    create: XOR<ReportsCreateWithoutBoxesInput, ReportsUncheckedCreateWithoutBoxesInput>
  }

  export type PalletCreateWithoutBoxesInput = {
    id?: string
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.PalletStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    report: ReportsCreateNestedOneWithoutPalletsInput
  }

  export type PalletUncheckedCreateWithoutBoxesInput = {
    id?: string
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.PalletStatus
    reportId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PalletCreateOrConnectWithoutBoxesInput = {
    where: PalletWhereUniqueInput
    create: XOR<PalletCreateWithoutBoxesInput, PalletUncheckedCreateWithoutBoxesInput>
  }

  export type CodesCreateWithoutBoxInput = {
    id?: string
    code: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    report: ReportsCreateNestedOneWithoutCodesInput
  }

  export type CodesUncheckedCreateWithoutBoxInput = {
    id?: string
    code: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    reportId: string
  }

  export type CodesCreateOrConnectWithoutBoxInput = {
    where: CodesWhereUniqueInput
    create: XOR<CodesCreateWithoutBoxInput, CodesUncheckedCreateWithoutBoxInput>
  }

  export type CodesCreateManyBoxInputEnvelope = {
    data: CodesCreateManyBoxInput | CodesCreateManyBoxInput[]
    skipDuplicates?: boolean
  }

  export type ReportsUpsertWithoutBoxesInput = {
    update: XOR<ReportsUpdateWithoutBoxesInput, ReportsUncheckedUpdateWithoutBoxesInput>
    create: XOR<ReportsCreateWithoutBoxesInput, ReportsUncheckedCreateWithoutBoxesInput>
    where?: ReportsWhereInput
  }

  export type ReportsUpdateToOneWithWhereWithoutBoxesInput = {
    where?: ReportsWhereInput
    data: XOR<ReportsUpdateWithoutBoxesInput, ReportsUncheckedUpdateWithoutBoxesInput>
  }

  export type ReportsUpdateWithoutBoxesInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUpdateManyWithoutReportNestedInput
    pallets?: PalletUpdateManyWithoutReportNestedInput
  }

  export type ReportsUncheckedUpdateWithoutBoxesInput = {
    id?: StringFieldUpdateOperationsInput | string
    agent?: NullableStringFieldUpdateOperationsInput | string | null
    gtin?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    dateManufacture?: NullableStringFieldUpdateOperationsInput | string | null
    productionPlan?: NullableStringFieldUpdateOperationsInput | string | null
    orderNumber?: NullableStringFieldUpdateOperationsInput | string | null
    qualityCertificate?: NullableStringFieldUpdateOperationsInput | string | null
    piecesPerPackage?: NullableStringFieldUpdateOperationsInput | string | null
    packagingPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelsPerPallet?: NullableStringFieldUpdateOperationsInput | string | null
    nl?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    operatingHours?: NullableStringFieldUpdateOperationsInput | string | null
    db?: NullableStringFieldUpdateOperationsInput | string | null
    docId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    marking?: EnumReportStatusMarkingFieldUpdateOperationsInput | $Enums.ReportStatusMarking
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUncheckedUpdateManyWithoutReportNestedInput
    pallets?: PalletUncheckedUpdateManyWithoutReportNestedInput
  }

  export type PalletUpsertWithoutBoxesInput = {
    update: XOR<PalletUpdateWithoutBoxesInput, PalletUncheckedUpdateWithoutBoxesInput>
    create: XOR<PalletCreateWithoutBoxesInput, PalletUncheckedCreateWithoutBoxesInput>
    where?: PalletWhereInput
  }

  export type PalletUpdateToOneWithWhereWithoutBoxesInput = {
    where?: PalletWhereInput
    data: XOR<PalletUpdateWithoutBoxesInput, PalletUncheckedUpdateWithoutBoxesInput>
  }

  export type PalletUpdateWithoutBoxesInput = {
    id?: StringFieldUpdateOperationsInput | string
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPalletStatusFieldUpdateOperationsInput | $Enums.PalletStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    report?: ReportsUpdateOneRequiredWithoutPalletsNestedInput
  }

  export type PalletUncheckedUpdateWithoutBoxesInput = {
    id?: StringFieldUpdateOperationsInput | string
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPalletStatusFieldUpdateOperationsInput | $Enums.PalletStatus
    reportId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CodesUpsertWithWhereUniqueWithoutBoxInput = {
    where: CodesWhereUniqueInput
    update: XOR<CodesUpdateWithoutBoxInput, CodesUncheckedUpdateWithoutBoxInput>
    create: XOR<CodesCreateWithoutBoxInput, CodesUncheckedCreateWithoutBoxInput>
  }

  export type CodesUpdateWithWhereUniqueWithoutBoxInput = {
    where: CodesWhereUniqueInput
    data: XOR<CodesUpdateWithoutBoxInput, CodesUncheckedUpdateWithoutBoxInput>
  }

  export type CodesUpdateManyWithWhereWithoutBoxInput = {
    where: CodesScalarWhereInput
    data: XOR<CodesUpdateManyMutationInput, CodesUncheckedUpdateManyWithoutBoxInput>
  }

  export type NomenclatureCreateWithoutContractorInput = {
    id?: string
    code?: string | null
    name?: string | null
    displayName?: string | null
    productBarcode?: string | null
    volume?: string | null
    egaisCode?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    externalCode?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NomenclatureUncheckedCreateWithoutContractorInput = {
    id?: string
    code?: string | null
    name?: string | null
    displayName?: string | null
    productBarcode?: string | null
    volume?: string | null
    egaisCode?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    externalCode?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NomenclatureCreateOrConnectWithoutContractorInput = {
    where: NomenclatureWhereUniqueInput
    create: XOR<NomenclatureCreateWithoutContractorInput, NomenclatureUncheckedCreateWithoutContractorInput>
  }

  export type NomenclatureCreateManyContractorInputEnvelope = {
    data: NomenclatureCreateManyContractorInput | NomenclatureCreateManyContractorInput[]
    skipDuplicates?: boolean
  }

  export type NomenclatureUpsertWithWhereUniqueWithoutContractorInput = {
    where: NomenclatureWhereUniqueInput
    update: XOR<NomenclatureUpdateWithoutContractorInput, NomenclatureUncheckedUpdateWithoutContractorInput>
    create: XOR<NomenclatureCreateWithoutContractorInput, NomenclatureUncheckedCreateWithoutContractorInput>
  }

  export type NomenclatureUpdateWithWhereUniqueWithoutContractorInput = {
    where: NomenclatureWhereUniqueInput
    data: XOR<NomenclatureUpdateWithoutContractorInput, NomenclatureUncheckedUpdateWithoutContractorInput>
  }

  export type NomenclatureUpdateManyWithWhereWithoutContractorInput = {
    where: NomenclatureScalarWhereInput
    data: XOR<NomenclatureUpdateManyMutationInput, NomenclatureUncheckedUpdateManyWithoutContractorInput>
  }

  export type NomenclatureScalarWhereInput = {
    AND?: NomenclatureScalarWhereInput | NomenclatureScalarWhereInput[]
    OR?: NomenclatureScalarWhereInput[]
    NOT?: NomenclatureScalarWhereInput | NomenclatureScalarWhereInput[]
    id?: StringFilter<"Nomenclature"> | string
    code?: StringNullableFilter<"Nomenclature"> | string | null
    name?: StringNullableFilter<"Nomenclature"> | string | null
    displayName?: StringNullableFilter<"Nomenclature"> | string | null
    productBarcode?: StringNullableFilter<"Nomenclature"> | string | null
    volume?: StringNullableFilter<"Nomenclature"> | string | null
    egaisCode?: StringNullableFilter<"Nomenclature"> | string | null
    expirationDate?: StringNullableFilter<"Nomenclature"> | string | null
    alcoholPercent?: StringNullableFilter<"Nomenclature"> | string | null
    contractorId?: StringNullableFilter<"Nomenclature"> | string | null
    labelBox?: StringNullableFilter<"Nomenclature"> | string | null
    labelPallet?: StringNullableFilter<"Nomenclature"> | string | null
    externalCode?: StringNullableFilter<"Nomenclature"> | string | null
    adInfo1?: StringNullableFilter<"Nomenclature"> | string | null
    adInfo2?: StringNullableFilter<"Nomenclature"> | string | null
    createdAt?: DateTimeFilter<"Nomenclature"> | Date | string
    updatedAt?: DateTimeFilter<"Nomenclature"> | Date | string
  }

  export type ContractorCreateWithoutNomenclaturesInput = {
    id?: string
    code?: string | null
    name?: string | null
    exportFormat?: string | null
    barcodeType?: string | null
    fileNameFormat?: string | null
    lineNumber?: string | null
    contractorEgaisId?: string | null
    shipperEgaisId?: string | null
    shipperName?: string | null
    recipientEgaisId?: string | null
    recipientName?: string | null
    ssccExtension?: string | null
    gs1Code?: string | null
    additionalInfo?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContractorUncheckedCreateWithoutNomenclaturesInput = {
    id?: string
    code?: string | null
    name?: string | null
    exportFormat?: string | null
    barcodeType?: string | null
    fileNameFormat?: string | null
    lineNumber?: string | null
    contractorEgaisId?: string | null
    shipperEgaisId?: string | null
    shipperName?: string | null
    recipientEgaisId?: string | null
    recipientName?: string | null
    ssccExtension?: string | null
    gs1Code?: string | null
    additionalInfo?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContractorCreateOrConnectWithoutNomenclaturesInput = {
    where: ContractorWhereUniqueInput
    create: XOR<ContractorCreateWithoutNomenclaturesInput, ContractorUncheckedCreateWithoutNomenclaturesInput>
  }

  export type ContractorUpsertWithoutNomenclaturesInput = {
    update: XOR<ContractorUpdateWithoutNomenclaturesInput, ContractorUncheckedUpdateWithoutNomenclaturesInput>
    create: XOR<ContractorCreateWithoutNomenclaturesInput, ContractorUncheckedCreateWithoutNomenclaturesInput>
    where?: ContractorWhereInput
  }

  export type ContractorUpdateToOneWithWhereWithoutNomenclaturesInput = {
    where?: ContractorWhereInput
    data: XOR<ContractorUpdateWithoutNomenclaturesInput, ContractorUncheckedUpdateWithoutNomenclaturesInput>
  }

  export type ContractorUpdateWithoutNomenclaturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    exportFormat?: NullableStringFieldUpdateOperationsInput | string | null
    barcodeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileNameFormat?: NullableStringFieldUpdateOperationsInput | string | null
    lineNumber?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperName?: NullableStringFieldUpdateOperationsInput | string | null
    recipientEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    ssccExtension?: NullableStringFieldUpdateOperationsInput | string | null
    gs1Code?: NullableStringFieldUpdateOperationsInput | string | null
    additionalInfo?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContractorUncheckedUpdateWithoutNomenclaturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    exportFormat?: NullableStringFieldUpdateOperationsInput | string | null
    barcodeType?: NullableStringFieldUpdateOperationsInput | string | null
    fileNameFormat?: NullableStringFieldUpdateOperationsInput | string | null
    lineNumber?: NullableStringFieldUpdateOperationsInput | string | null
    contractorEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    shipperName?: NullableStringFieldUpdateOperationsInput | string | null
    recipientEgaisId?: NullableStringFieldUpdateOperationsInput | string | null
    recipientName?: NullableStringFieldUpdateOperationsInput | string | null
    ssccExtension?: NullableStringFieldUpdateOperationsInput | string | null
    gs1Code?: NullableStringFieldUpdateOperationsInput | string | null
    additionalInfo?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CodesCreateManyReportInput = {
    id?: string
    code: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    boxId?: string | null
  }

  export type PalletCreateManyReportInput = {
    id?: string
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.PalletStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BoxCreateManyReportInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    palletId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CodesUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    box?: BoxUpdateOneWithoutCodesNestedInput
  }

  export type CodesUncheckedUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    boxId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CodesUncheckedUpdateManyWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    boxId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PalletUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPalletStatusFieldUpdateOperationsInput | $Enums.PalletStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    boxes?: BoxUpdateManyWithoutPalletNestedInput
  }

  export type PalletUncheckedUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPalletStatusFieldUpdateOperationsInput | $Enums.PalletStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    boxes?: BoxUncheckedUpdateManyWithoutPalletNestedInput
  }

  export type PalletUncheckedUpdateManyWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPalletStatusFieldUpdateOperationsInput | $Enums.PalletStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BoxUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    pallet?: PalletUpdateOneWithoutBoxesNestedInput
    codes?: CodesUpdateManyWithoutBoxNestedInput
  }

  export type BoxUncheckedUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    palletId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUncheckedUpdateManyWithoutBoxNestedInput
  }

  export type BoxUncheckedUpdateManyWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    palletId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BoxCreateManyPalletInput = {
    id?: string
    boxNumber?: number | null
    boxLabel?: string | null
    status?: $Enums.BoxStatus
    reportId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BoxUpdateWithoutPalletInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    report?: ReportsUpdateOneRequiredWithoutBoxesNestedInput
    codes?: CodesUpdateManyWithoutBoxNestedInput
  }

  export type BoxUncheckedUpdateWithoutPalletInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    reportId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUncheckedUpdateManyWithoutBoxNestedInput
  }

  export type BoxUncheckedUpdateManyWithoutPalletInput = {
    id?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumBoxStatusFieldUpdateOperationsInput | $Enums.BoxStatus
    reportId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CodesCreateManyBoxInput = {
    id?: string
    code: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    reportId: string
  }

  export type CodesUpdateWithoutBoxInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    report?: ReportsUpdateOneRequiredWithoutCodesNestedInput
  }

  export type CodesUncheckedUpdateWithoutBoxInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    reportId?: StringFieldUpdateOperationsInput | string
  }

  export type CodesUncheckedUpdateManyWithoutBoxInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    reportId?: StringFieldUpdateOperationsInput | string
  }

  export type NomenclatureCreateManyContractorInput = {
    id?: string
    code?: string | null
    name?: string | null
    displayName?: string | null
    productBarcode?: string | null
    volume?: string | null
    egaisCode?: string | null
    expirationDate?: string | null
    alcoholPercent?: string | null
    labelBox?: string | null
    labelPallet?: string | null
    externalCode?: string | null
    adInfo1?: string | null
    adInfo2?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NomenclatureUpdateWithoutContractorInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    egaisCode?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NomenclatureUncheckedUpdateWithoutContractorInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    egaisCode?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NomenclatureUncheckedUpdateManyWithoutContractorInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    productBarcode?: NullableStringFieldUpdateOperationsInput | string | null
    volume?: NullableStringFieldUpdateOperationsInput | string | null
    egaisCode?: NullableStringFieldUpdateOperationsInput | string | null
    expirationDate?: NullableStringFieldUpdateOperationsInput | string | null
    alcoholPercent?: NullableStringFieldUpdateOperationsInput | string | null
    labelBox?: NullableStringFieldUpdateOperationsInput | string | null
    labelPallet?: NullableStringFieldUpdateOperationsInput | string | null
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo1?: NullableStringFieldUpdateOperationsInput | string | null
    adInfo2?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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