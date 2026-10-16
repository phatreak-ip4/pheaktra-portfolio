import React from "react";
import { Code, Database, Server, Wrench } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Laravel } from "@/components/ui/svgs/laravel";
import { Php } from "@/components/ui/svgs/php";
import { Git } from "@/components/ui/svgs/git";
import { GoogleAnalytics } from "@/components/ui/svgs/googleAnalytics";
import { Mysql } from "@/components/ui/svgs/mysql";
import { Tailwind } from "@/components/ui/svgs/tailwind";
import { Flutter } from "@/components/ui/svgs/flutter";
import { Html5 } from "@/components/ui/svgs/html5";
import { Css3 } from "@/components/ui/svgs/css3";
import { Bootstrap } from "@/components/ui/svgs/bootstrap";
import { ExpressJS } from "@/components/ui/svgs/expressJS";
import { JavaScript } from "@/components/ui/svgs/JavaScript";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Mongodb } from "@/components/ui/svgs/mongodb";
import { GitHub } from "@/components/ui/svgs/gitHub";
import { GitLab } from "@/components/ui/svgs/gitLab";
import { Postman } from "@/components/ui/svgs/postman";

export const iconMap: Record<string, React.ComponentType<any>> = {
  Code: (props) => <Code {...props} />,
  Database: (props) => <Database {...props} />,
  Server: (props) => <Server {...props} />,
  Wrench: (props) => <Wrench {...props} />,
  ReactLight: (props) => <ReactLight {...props} />,
  NextjsIconDark: (props) => <NextjsIconDark {...props} />,
  Typescript: (props) => <Typescript {...props} />,
  Nodejs: (props) => <Nodejs {...props} />,
  Laravel: (props) => <Laravel {...props} />,
  Php: (props) => <Php {...props} />,
  Git: (props) => <Git {...props} />,
  GoogleAnalytics: (props) => <GoogleAnalytics {...props} />,
  Mysql: (props) => <Mysql {...props} />,
  Tailwind: (props) => <Tailwind {...props} />,
  Flutter: (props) => <Flutter {...props} />,
  Html5: (props) => <Html5 {...props} />,
  Css3: (props) => <Css3 {...props} />,
  Bootstrap: (props) => <Bootstrap {...props} />,
  ExpressJS: (props) => <ExpressJS {...props} />,
  JavaScript: (props) => <JavaScript {...props} />,
  Postgresql: (props) => <Postgresql {...props} />,
  Mongodb: (props) => <Mongodb {...props} />,
  GitHub: (props) => <GitHub {...props} />,
  GitLab: (props) => <GitLab {...props} />,
  Postman: (props) => <Postman {...props} />,
};
