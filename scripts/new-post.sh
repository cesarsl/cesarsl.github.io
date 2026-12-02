#!/usr/bin/env bash
set -euo pipefail

# Bootstrap one or two cross-linked bilingual Hugo Page Bundles in content/blog/.
#
# Usage:
#   ./scripts/new-post.sh <en-slug> <pt-slug>   # Bilingual pair (cross-linked)
#   ./scripts/new-post.sh <en-slug>             # Single English post
#   ./scripts/new-post.sh --pt <pt-slug>        # Single Portuguese post

usage() {
    cat <<'EOF'
Usage:
  ./scripts/new-post.sh <en-slug> <pt-slug>   Create cross-linked EN + PT drafts
  ./scripts/new-post.sh <en-slug>             Create a single EN draft
  ./scripts/new-post.sh --pt <pt-slug>        Create a single PT draft

Examples:
  ./scripts/new-post.sh design-systems-lessons licoes-de-design-systems
  ./scripts/new-post.sh --pt notas-sobre-arquitetura
EOF
    exit 1
}

normalize_slug() {
    local raw="$1"
    # Strip optional leading YYYY-MM-DD-, lowercase, keep [a-z0-9-]
    raw="${raw#[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]-}"
    raw="$(printf '%s' "$raw" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9-]+/-/g; s/^-+//; s/-+$//')"
    printf '%s' "$raw"
}

title_from_slug() {
    printf '%s' "$1" | tr '-' ' ' | awk '{
        for (i = 1; i <= NF; i++) {
            $i = toupper(substr($i, 1, 1)) substr($i, 2)
        }
        print
    }'
}

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BLOG_DIR="${ROOT_DIR}/content/blog"

if [[ $# -lt 1 || $# -gt 2 ]]; then
    usage
fi

if [[ "$1" == "-h" || "$1" == "--help" ]]; then
    usage
fi

EN_SLUG=""
PT_SLUG=""

if [[ "$1" == "--pt" ]]; then
    [[ $# -eq 2 ]] || usage
    PT_SLUG="$(normalize_slug "$2")"
elif [[ $# -eq 2 ]]; then
    EN_SLUG="$(normalize_slug "$1")"
    PT_SLUG="$(normalize_slug "$2")"
else
    EN_SLUG="$(normalize_slug "$1")"
fi

if [[ -z "$EN_SLUG" && -z "$PT_SLUG" ]]; then
    echo "Error: provide at least one valid slug (letters, numbers, hyphens)." >&2
    exit 1
fi

TODAY="$(date +%Y-%m-%d)"
YEAR_MONTH="$(date +%Y/%m)"
ISO_DATE="$(date +%Y-%m-%dT%H:%M:%S%:z)"

create_bundle() {
    local slug="$1"
    local lang="$2"
    local translation_url="$3"
    local dir="${BLOG_DIR}/${TODAY}-${slug}"
    local file="${dir}/index.md"
    local title
    title="$(title_from_slug "$slug")"

    if [[ -e "$dir" ]]; then
        echo "Error: ${dir} already exists." >&2
        exit 1
    fi

    mkdir -p "$dir"

    {
        echo "---"
        echo "title: \"${title}\""
        echo "slug: \"${slug}\""
        echo "description: \"\""
        echo "date: ${ISO_DATE}"
        echo "lang: \"${lang}\""
        if [[ -n "$translation_url" ]]; then
            echo "translation: \"${translation_url}\""
        fi
        echo "tags: []"
        echo "draft: true"
        echo "toc: false"
        echo "---"
        echo ""
        if [[ "$lang" == "pt" ]]; then
            echo "Escreva seu post aqui..."
        else
            echo "Write your post here..."
        fi
    } > "$file"

    echo "Created: ${file#${ROOT_DIR}/}  ->  /blog/${YEAR_MONTH}/${slug}/"
}

if [[ -n "$EN_SLUG" && -n "$PT_SLUG" ]]; then
    create_bundle "$EN_SLUG" "en" "/blog/${YEAR_MONTH}/${PT_SLUG}/"
    create_bundle "$PT_SLUG" "pt" "/blog/${YEAR_MONTH}/${EN_SLUG}/"
elif [[ -n "$EN_SLUG" ]]; then
    create_bundle "$EN_SLUG" "en" ""
else
    create_bundle "$PT_SLUG" "pt" ""
fi

echo ""
echo "Preview drafts locally with: hugo server -D"
