import type { ComponentType, SVGProps } from "react";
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

export type IconComponentProps = SVGProps<SVGSVGElement>;

export const iconMap: Record<string, ComponentType<IconComponentProps>> = {
  Code: (props: IconComponentProps) => <Code {...props} />,
  Database: (props: IconComponentProps) => <Database {...props} />,
  Server: (props: IconComponentProps) => <Server {...props} />,
  Wrench: (props: IconComponentProps) => <Wrench {...props} />,
  ReactLight: (props: IconComponentProps) => <ReactLight {...props} />,
  NextjsIconDark: (props: IconComponentProps) => <NextjsIconDark {...props} />,
  Typescript: (props: IconComponentProps) => <Typescript {...props} />,
  Nodejs: (props: IconComponentProps) => <Nodejs {...props} />,
  Laravel: (props: IconComponentProps) => <Laravel {...props} />,
  Php: (props: IconComponentProps) => <Php {...props} />,
  Git: (props: IconComponentProps) => <Git {...props} />,
  GoogleAnalytics: (props: IconComponentProps) => <GoogleAnalytics {...props} />,
  Mysql: (props: IconComponentProps) => <Mysql {...props} />,
  Tailwind: (props: IconComponentProps) => <Tailwind {...props} />,
  Flutter: (props: IconComponentProps) => <Flutter {...props} />,
  Html5: (props: IconComponentProps) => <Html5 {...props} />,
  Css3: (props: IconComponentProps) => <Css3 {...props} />,
  Bootstrap: (props: IconComponentProps) => <Bootstrap {...props} />,
  ExpressJS: (props: IconComponentProps) => <ExpressJS {...props} />,
  JavaScript: (props: IconComponentProps) => <JavaScript {...props} />,
  Postgresql: (props: IconComponentProps) => <Postgresql {...props} />,
  Mongodb: (props: IconComponentProps) => <Mongodb {...props} />,
  GitHub: (props: IconComponentProps) => <GitHub {...props} />,
  GitLab: (props: IconComponentProps) => <GitLab {...props} />,
  Postman: (props: IconComponentProps) => <Postman {...props} />,
};
