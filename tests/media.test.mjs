import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { prepareMedia } from "../scripts/prepare-media.mjs";

test("public display copies have bounded dimensions, no original metadata, and content-versioned URLs", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "portfolio-media-"));
  try {
    const sourceRoot = path.join(directory, "originals");
    const outputRoot = path.join(directory, "public");
    const manifestPath = path.join(directory, "generated/media.js");
    for (const group of ["about", "projects"]) {
      await mkdir(path.join(sourceRoot, group), { recursive: true });
      await sharp({ create: { width: 2400, height: 1800, channels: 3, background: "#123456" } })
        .withMetadata({ exif: { IFD0: { Artist: "Private original author" } } })
        .jpeg()
        .toFile(path.join(sourceRoot, group, "sample.jpg"));
    }
    const original = await readFile(path.join(sourceRoot, "about/sample.jpg"));
    assert.ok((await sharp(original).metadata()).exif);
    const images = await prepareMedia({ sourceRoot, outputRoot, manifestPath });
    for (const [group, limit] of [["about", 960], ["projects", 1600]]) {
      const image = images[`${group}/sample`];
      assert.match(image.src, new RegExp(`^/media/${group}/sample\\.[a-f0-9]{16}\\.webp$`));
      const bytes = await readFile(path.join(outputRoot, image.src.slice("/media/".length)));
      const metadata = await sharp(bytes).metadata();
      assert.ok(Math.max(metadata.width, metadata.height) <= limit);
      assert.equal(metadata.exif, undefined);
      assert.equal(metadata.icc, undefined);
      assert.equal(metadata.width, image.width);
      assert.equal(metadata.height, image.height);
      assert.notDeepEqual(bytes, original);
    }
    assert.deepEqual(await readFile(path.join(sourceRoot, "about/sample.jpg")), original);
    assert.deepEqual(await prepareMedia({ sourceRoot, outputRoot, manifestPath }), images);
    await sharp({ create: { width: 2400, height: 1800, channels: 3, background: "#654321" } })
      .jpeg().toFile(path.join(sourceRoot, "about/sample.jpg"));
    const changed = await prepareMedia({ sourceRoot, outputRoot, manifestPath });
    assert.notEqual(changed["about/sample"].src, images["about/sample"].src);
  } finally {
    assert.equal(path.dirname(path.resolve(directory)), path.resolve(os.tmpdir()));
    assert.ok(path.basename(directory).startsWith("portfolio-media-"));
    await rm(directory, { recursive: true, force: true });
  }
});
