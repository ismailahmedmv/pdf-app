#!/bin/bash
# Lets the release jobs of this repository, and nothing else, act on Google Play without a key file.
# The owner runs it once in Google Cloud Shell (shell.cloud.google.com, free), with the ID of a Google Cloud project:
#   tool/setup_play.sh PROJECT
# Running it again repairs the settings. It prints what to put in the two environments on GitHub. Those values are no
# passwords. They are kept as secrets so that public logs do not show them.
set -euo pipefail
project=${1:?the ID of the Google Cloud project}
# The number of this repository (gh api repos/OWNER/NAME --jq .id). Unlike the name, nobody else can ever get it.
repository=1512763290
pool=github
provider=pdf-app
g() { gcloud --project "$project" --quiet "$@"; }

g services enable androidpublisher.googleapis.com iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com
number="$(gcloud projects describe "$project" --format='value(projectNumber)')"
place="projects/$number/locations/global/workloadIdentityPools/$pool"
g iam workload-identity-pools describe "$pool" --location=global > /dev/null 2>&1 ||
  g iam workload-identity-pools create "$pool" --location=global --display-name='GitHub Actions'
action=create-oidc
if g iam workload-identity-pools providers describe "$provider" --location=global \
  --workload-identity-pool="$pool" > /dev/null 2>&1; then
  action=update-oidc
fi
g iam workload-identity-pools providers "$action" "$provider" --location=global --workload-identity-pool="$pool" \
  --issuer-uri=https://token.actions.githubusercontent.com \
  --attribute-mapping='google.subject=assertion.sub,attribute.job=assertion.repository_id+"/"+assertion.environment' \
  --attribute-condition="assertion.repository_id == '$repository' && assertion.ref == 'refs/heads/main'"

for environment in play-testing stores; do
  name="pdf-app-$environment"
  account="$name@$project.iam.gserviceaccount.com"
  g iam service-accounts describe "$account" > /dev/null 2>&1 || g iam service-accounts create "$name"
  g iam service-accounts add-iam-policy-binding "$account" --role=roles/iam.workloadIdentityUser \
    --member="principalSet://iam.googleapis.com/$place/attribute.job/$repository/$environment" > /dev/null
  printf '\nFor the environment %s on GitHub:\n' "$environment"
  printf 'PLAY_WORKLOAD_PROVIDER\n%s\nPLAY_SERVICE_ACCOUNT\n%s\n' "$place/providers/$provider" "$account"
done
printf '\nNew settings can take five minutes to work.\n'
