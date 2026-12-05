CREATE TABLE "pastes" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expires_at" TIMESTAMP(3),
    "max_views" INTEGER,
    "view_count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "pastes_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "pastes_slug_key" ON "pastes"("slug");
CREATE INDEX "pastes_slug_idx" ON "pastes"("slug");
CREATE INDEX "pastes_expires_at_idx" ON "pastes"("expires_at");
CREATE INDEX "pastes_max_views_idx" ON "pastes"("max_views");
