import type { Metadata } from "next";
import Link from "next/link";
import { CareerQuiz } from "../client";
import { PageHero, SectionTitle } from "../components";
import { careers } from "../data";

export const metadata: Metadata = { title: "AI 新职业", description: "12 个 AI 新岗位画像、真实要求、作品集、面试准备与职业匹配小测。" };
export default function CareersPage() { return <><PageHero index="05" eyebrow="CAREER SWITCHBOARD" title="别只问“学哪个 AI”，要问“想解决什么问题”。" intro="工具会变，岗位名称也会变。真正能积累的是创意、产品、工程、沟通与交付这几类能力。" aside="Prompt 通常是一项能力，不是稳定存在于所有公司的独立岗位。优先寻找更完整的职责组合。" /><section className="page-section"><SectionTitle kicker="12 ROLE CARDS" title="新岗位，也有老基本功" /><div className="career-grid">{careers.map((item, index) => <Link href={`/careers/${item.slug}`} key={item.slug}><div className="career-card-top"><span>0{index + 1}</span><em>{item.label}</em></div><h2>{item.name}</h2><p>{item.summary}</p><div><small>适合</small><strong>{item.fit}</strong></div><b>看岗位要求与路线 →</b></Link>)}</div></section><section className="page-section"><CareerQuiz items={careers} /></section></>; }
