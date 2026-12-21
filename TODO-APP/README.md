# autorejecttop/todo-app:1.4

Ran:

```
kubectl apply -f manifests/deployment.yaml
```

Checked result using:

```
kubectl logs -f todo-app-<INSERT-RANDOM-STRING-HERE>
```

## Note

- Defined an env var "PORT" to check whether the app works as intended
