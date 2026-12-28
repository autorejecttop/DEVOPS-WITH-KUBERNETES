# autorejecttop/log-and-ping:2.3

Prerequisites:

- Stopped all deployments, services, and ingresses on default namespace

Ran:

```
kubectl apply -f manifests/namespace.yaml
kubectl apply -f manifests/
```

Checked result using:

```
kubens exercises
kubectl get all
```
