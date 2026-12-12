#!/bin/sh
set -eu

# Use the image ID so concurrent reviews cannot overwrite one another's tag.
mkdir -p dist
results=$(mktemp -d "$PWD/dist/review.XXXXXX")
echo "Browser results: $results"
docker build --iidfile "$results/image" -f scripts/verify.Dockerfile .
image=$(cat "$results/image")
if [ "$#" -gt 0 ]; then
    set -- sh -ec 'npm run build:reference && npm run test:browser -- "$@"' review "$@"
fi
docker run --rm --init --network none --shm-size=1g \
    --mount "type=bind,src=$results,dst=/results" \
    -e KINRA_BROWSER_OUTPUT=/results/browser "$image" "$@"
