# autorejecttop/todo-app:1.5

Ran:

```
kubectl apply -f manifests/deployment.yaml
kubectl port-forward todo-app-<INSERT-RANDOM-STRING-HERE> 3000:8080
```

Checked result using:

```
firefox 127.0.0.1:3000
```
