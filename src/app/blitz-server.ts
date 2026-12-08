import { setupBlitzServer } from "@blitzjs/next"
import { AuthServerPlugin, PrismaStorage, simpleRolesIsAuthorized } from "@blitzjs/auth"
import db from "db"
import { BlitzLogger } from "blitz"
import { RpcServerPlugin } from "@blitzjs/rpc"
import { authConfig } from "./blitz-auth-config"

const { api, getBlitzContext, useAuthenticatedBlitzContext, invoke, withBlitzAuth } =
  setupBlitzServer({
    plugins: [
      AuthServerPlugin({
        ...authConfig,
        storage: PrismaStorage(db),
        isAuthorized: simpleRolesIsAuthorized,
      }),
      // Request inputs and results hold password hashes, tokens and API keys: keep them out of logs
      RpcServerPlugin({ logging: { verbose: false } }),
    ],
    logger: BlitzLogger({}),
  })

export { api, getBlitzContext, useAuthenticatedBlitzContext, invoke, withBlitzAuth }
