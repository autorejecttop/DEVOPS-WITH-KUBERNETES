# autorejecttop/log-and-ping:2.1

Prerequisites:

- Stopped all deployments, services, and ingresses on default namespace

Ran:

```
kubectl apply -f manifests/
```

Checked result using:

```
firefox http://localhost:8081/pingpong # many times
firefox http://localhost:8081/
```
