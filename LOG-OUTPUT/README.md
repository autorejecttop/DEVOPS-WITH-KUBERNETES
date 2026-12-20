# autorejecttop/log-output:1.1

Ran:

```
docker build -t autorejecttop/log-output:1.1 .
kubectl create deployment log-output --image=autorejecttop/log-output:1.1
```

Checked result using:

```
kubectl logs -f log-output-<INSERT-RANDOM-STRING-HERE>
```
