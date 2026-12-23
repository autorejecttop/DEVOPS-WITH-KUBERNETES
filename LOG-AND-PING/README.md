# autorejecttop/log-and-ping:1.10

Prerequisites:

- Stopped all deployments, services, and ingresses on default namespace

Ran:

```
kubectl apply -f manifests/
```

Checked result using:

```
firefox http://localhost:8081/
kubectl exec log-output-dep-<INSERT-RANDOM-STRING-HERE> -c log-output-generator -- cat /usr/src/app/files/log.txt
kubectl exec log-output-dep-<INSERT-RANDOM-STRING-HERE> -c log-output-reader -- cat /usr/src/app/files/log.txt
```
