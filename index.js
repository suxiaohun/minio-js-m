//测试用
export function GetBuffer(obj) {
  var stream = Buffer.from(obj);
  console.log(stream.length);
  return stream;
}

//封装的上传到minio
export function putObject(file, fileName) {
  console.log("MinioJs.putObject:");
  console.log(file);
  let buf = Buffer.from(file); //Buffer
  var Minio = require("minio");
  var minioClient = new Minio.Client({
    endPoint: "192.168.2.98",
    port: 9002,
    useSSL: false,
    accessKey: "admin",
    secretKey: "12345678",
  });
  minioClient.putObject("act", fileName, buf, function (err, data) {
    if (err) console.log(err);
    else console.log("Successfully uploaded data to testbucket/testobject");
  });
}
