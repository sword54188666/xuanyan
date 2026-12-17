export const COS_PROXY_PREFIX =
  "https://tzyy-1330068502.cos.ap-beijing.myqcloud.com";

export const cosAsset = (path) =>
  `${COS_PROXY_PREFIX}/${String(path).replace(/^\/+/, "")}`;
