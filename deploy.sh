set -e

NAME="kubernetes-demo-api"
USERNAME="lelouchzh"
IMAGE="$USERNAME/$NAME:latest"

echo "创建docker镜像中..."
docker build -t "$IMAGE" .

echo "docker push ..."
docker push "$IMAGE"

echo "应用 Kubernetes 配置清单..."
kubectl apply -f "k8s/deployment.yaml"
kubectl apply -f "k8s/service.yaml"

echo "列出pods资源"
kubectl get pods

echo "列出核心服务..."
kubectl get services $NAME-service