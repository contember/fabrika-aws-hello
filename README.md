# fabrika-aws-hello

The smallest Fabrika contract application: a health endpoint and nothing else. It exists to check deploys on the
AWS provider of [Fabrika](https://github.com/contember/fabrika-platform) end to end: registration, the image build,
the ECS service and an environment's secrets.

```
fabrika app register --provider=aws --app=aws-hello --repo=https://github.com/<owner>/fabrika-aws-hello \
  --env=prod --namespace=<namespace> --domain=<host> --installation-id=none
fabrika control deploy --app=aws-hello --env=prod --wait
```
