# autorejecttop/log-and-ping:1.11

Prerequisites:

- Stopped all deployments, services, and ingresses on default namespace

Ran:

```
kubectl apply -f manifests/
```

Checked result using:

```
firefox http://localhost:8081/
firefox http://localhost:8081/pingpong
```

Notes:

- Stumbled upon directory permission issue
