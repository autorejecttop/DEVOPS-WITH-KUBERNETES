# autorejecttop/todo-app:2.2

Prerequisites:

- Stopped all services and ingresses on default namespace

Ran:

```
kubectl apply -f manifests/namespace.yaml
kubectl apply -f manifests/
```

Checked result using:

```
kubens project
kubectl get all
```
