# autorejecttop/log-and-ping:1.9

Prerequisites:

- Stopped all services on default namespace

Ran:

```
kubectl apply -f manifests/
```

Checked result using:

```
firefox http://localhost:8081/
firefox http://localhost:8081/pingpong
```
