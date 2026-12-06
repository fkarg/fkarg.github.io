import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"

test("the Freelancing directory and its aliases load the overview with working assets", (t) => {
  const output = mkdtempSync(join(tmpdir(), "quartz-build-"))
  t.after(() => rmSync(output, { force: true, recursive: true }))
  execFileSync(process.execPath, ["quartz/bootstrap-cli.mjs", "build", "-c", "2", "-o", output])

  // The mirror redirects to the directory URL. Its HTML must resolve assets from there.
  const page = new URL("https://example.com/home/freelancing/")
  const html = readFileSync(join(output, page.pathname, "index.html"), "utf8")
  assert.match(html, /<title>Freelancing<\/title>/)
  for (const resource of [
    html.match(/<link href="([^"]+)" rel="stylesheet"[^>]+data-persist/)?.[1],
    html.match(/<script src="([^"]+prescript[^"]*\.js)"/)?.[1],
  ]) {
    assert.ok(resource, "expected the core style and script in the page")
    assert.equal(new URL(resource, page).pathname.split("/").length, 2)
    assert.ok(existsSync(join(output, new URL(resource, page).pathname)), resource)
  }
  const project = html.match(/href="([^"]*triplum)"/)?.[1]
  assert.ok(project)
  assert.equal(new URL(project, page).pathname, "/home/freelancing/triplum")
  assert.ok(existsSync(join(output, "home/freelancing/triplum.html")))

  for (const alias of ["/freelance", "/freelance/", "/freelancing", "/freelancing/"]) {
    const file = alias.endsWith("/") ? `${alias}index.html` : `${alias}.html`
    const redirect = readFileSync(join(output, file), "utf8")
    const target = redirect.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1]
    assert.ok(target, `missing refresh target for ${alias}`)
    assert.equal(new URL(target, new URL(alias, page)).href, page.href)
  }
})
