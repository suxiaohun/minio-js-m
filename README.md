## MinioJS
Minio的客户端使用必须依赖node.js, 无法在vite项目中使用, 此项目把minio的使用打包为纯js,可以在浏览器中直接调用minio的客户端

## 安装
yarn add minio-js

## 源码地址
https://gitee.com/zheyiw/minio-js-m

## 在vue2中使用
以下例子在webpack构建的项目中正常使用, 在vite构建的项目中使用是依然报错, "Uncaught TypeError: Class extends value undefined is not a constructor or null", 目前还未解决, 如果要在vite项目中使用, 直接引用MinioJs.js文件(文件很大, 按需引入), 以js的方法使用, 参考index.html
~~~
<template>
  <div id="nav">
    <p>MinioJs上传文件：</p>
    <input ref="input" type="file" @change="handleFiles" />
  </div>
</template>

<script>
import { initMinio, putObject } from "minio-js";

export default {
  methods: {
    handleFiles(event) {
      var f = event.target.files[0];
      let reader = new FileReader();
      reader.readAsArrayBuffer(f);
      reader.onload = function(e) {
        let res = e.target.result; //ArrayBuffer
        //先初始化
        initMinio({
          endPoint: "192.168.2.98",
          port: 9002,
          useSSL: false,
          accessKey: "admin",
          secretKey: "12345678",
        });
        //再上传
        putObject("bucket1", res, f.name);
        console.log("上传中...");
      };
    },
  },
};
</script>
~~~

## 在html中使用
~~~
<html>
  <head>
    <title>MinioJs</title>
  </head>
  <body>
    <div id="root">MinioJs</div>
    <script type="text/javascript" src="./MinioJs.js"></script>
    <script
      type="text/javascript"
      src="http://code.jquery.com/jquery-1.10.2.min.js"
    ></script>
    <div id="nav">
      <p>Minio文件上传：</p>
      <form id="form"><input type="file" name="file" id="file" /><br /></form>
    </div>
    <script type="text/javascript">
      $(function () {
        form.reset(); //清除浏览器记录的上次记录
        var file;
        $(form).on("change", "#file", function (e) {
          console.log(this.value); //文件路径
          console.log(this.files[0].name); //文件名

          //把文件以ArrayBuffer的形式读取后给Minio上传
          var f = this.files[0];
          let reader = new FileReader();
          reader.readAsArrayBuffer(f);
          reader.onload = function (e) {
            let res = e.target.result; //ArrayBuffer
            //先初始化
            MinioJs.initMinio({
              endPoint: "192.168.2.98",
              port: 9002,
              useSSL: false,
              accessKey: "admin",
              secretKey: "12345678",
            });
            //再上传
            MinioJs.putObject("bucket1", res, f.name);
            console.log("尝试上传中...");
          };
        });
      });
    </script>
  </body>
</html>
~~~

## 在vite项目中使用
把MinioJs.js放在public目录下面,在index.html中引入
~~~
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <link rel="icon" href="/favicon.ico" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vite App</title>
  <script type="text/javascript" src="config.js"></script>
  <script type="text/javascript" src="MinioJs.js"></script>
</head>

<body>
  <div id="app"></div>
  <script type="module" src="/src/main.ts"></script>
</body>

</html>
~~~
使用
~~~
<template>
  <div id="nav">
    <p>MinioJs上传文件：</p>
    <input ref="input" type="file" @change="handleFiles" />
  </div>
</template>
<script lang="ts">
declare const MinioJs: any //定义

export default {
  methods: {
    handleFiles(event: any) {
      var f = event.target.files[0]
      let reader = new FileReader()
      reader.readAsArrayBuffer(f)
      reader.onload = function (e: any) {
        let res = e.target.result //ArrayBuffer
        //先初始化
        MinioJs.initMinio({
          endPoint: '192.168.2.98',
          port: 9002,
          useSSL: false,
          accessKey: 'admin',
          secretKey: '12345678',
        })
        //再上传
        MinioJs.putObject("bucket1", res, f.name)
        console.log('上传中...')
      }
    },
  },
}
</script>
~~~