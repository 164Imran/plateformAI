---
source: upload:imran.elazri@cy-tech.fr
title: Mécanique_quantique- L3-1
---

## Page 1

Mécanique quantique — L3
Harold Erbin

## Page 2

Notes de cours de Magistère L3 donné par M. Lafarge.
Ce texte est publié sous la licence libre
Licence Art Libre :
http://artlibre.org/licence/lal/
Version : 8 avril 2010
Site : http://harold.e.free.fr/

## Page 3

Sommaire
I
Concepts fondamentaux
1
1
Introduction
3
2
L’expérience Stern et Gerlach
5
3
Kets, bras et opérateurs
9
4
Bases de l’espace des états et représentation matricielle
15
5
Mesures et grandeurs physiques
19
6
Évolution temporelle
25
7
Produit tensoriel d’espaces d’états
27
8
Retour sur le spin 1/2
29
II
Mécanique ondulatoire
31
9
Relations de commutation canonique
33
10 Fonction d’onde
35
11 Particule libre
37
12 Base des ondes planes
39
13 Particules dans une boite
41
14 Courant de probabilité
43
15 Eﬀet tunnel
45
16 Généraltion à trois dimensions
49
17 Oscillateurs harmoniques quantiques
51
18 Système à deux niveaux
61
19 Spin 1/2 en champ magnétique
65
iii

## Page 4

SOMMAIRE
20 Évolution libre
67
21 Phénomène de résonance
69
22 Particules identiques en mécanique quantique
71
23 États intriqués
77
Outils mathématiques
85
Annexes
85
Index
87
Table des matières
89
iv

## Page 5

Première partie
Concepts fondamentaux
1

## Page 7

Chapitre 1
Introduction
1.1
Préambule
La description habituelle part de la physique classique pour, progressive-
ment, passer à la physique quantique (problème du corps noir. . .).
La mécanique quantique a commencé à être développée vers 1920. Le développe-
ment du formalisme a été achevé vers 1926. L’invention de la mécanique quan-
tique est dû au fait que la physique classique 1 ne permettait pas d’expliquer le
comportement de la matière au niveau microscopique, par exemple :
– la conductivité des matériaux ;
– la stabilité et la physique des atomes.
1.2
Expériences et eﬀets précurseurs
– Rayonnement du corps noir : émission d’un rayonnement électromagné-
tique par un corps en équilibre à température constante.
Planck expliqua correctement le phénomène, en 1900, avec la loi qui porte
son nom.
– Spectres atomiques discrets : présence de raies correspondant à des valeurs
d’énergie particulières pour lesquelles les atomes peuvent absorber ou
émettre de la lumière.
1.3
Quantitication et constante de Planck
Dans toutes ces expériences, on observe le caractère discret des énergies mises
en jeu. L’origine du mot "quantique" vient d’ailleurs de cette particularité : il
vient de "quantum", qui désigne une unité discrète, une quantité bien déﬁnie.
Il a été nécessaire d’introduire une nouvelle constante fondamentale : la
constante de Planck, notée h, avec
h = 6.62 × 10−34 J · s
(1.1)
1. La physique classique englobe : la mécanique classique, la thermodynamique et l’élec-
tromagnétisme.
3

## Page 8

CHAPITRE 1. INTRODUCTION
On utilise aussi beaucoup la constante de Planck réduite
ℏ= h
2π ≈1.05 × 10−34 J · s
(1.2)
h correspond au rapport entre l’énergie d’un rayonnement électromagnétique
et de sa fréquence, ce qui nous donne
E = hν = ℏω
(1.3)
h est donc la constante fondamentale des phénomènes quantiques. Elle est
très petite, ce qui entraine des diﬃcultés pour observer les phénomènes quan-
tiques (cet ordre de grandeur correspond à l’échelle des atomes).
1.3.1
Analyse dimensionnelle
[ℏ] = ML2T −2 × T
= ML2T −1
=
L
|{z}
longueur
×
MLT −1
|
{z
}
quantité de mouvement
ce qui correspond aux dimensions d’un moment cinétique. Nous verrons que ℏ
est un quantum de moment cinétique.
1.4
Aujourd’hui
Toute la compréhension du comportement de la matière des noyaux aux
solides est basée sur la mécanique quantique. De plus, de nouveau phénomènes
spéciﬁquement quantiques se sont développés, par exemple :
– résonance magnétique nucléiare (RMN) : excitation du spin des atomes ;
– la physique des semiconducteurs ;
– les lasers (light ampliﬁcation by stimulated emission of radiation).
Remarque : En mécanique quantique, il existe très peu de problèmes dont l’on
peut trouver la solution exacte.
4

## Page 9

Chapitre 2
L’expérience Stern et
Gerlach
2.1
Description
Cette expérience a été réalisée à Frankfort en 1922 par O. Stern et W.
Gerlach.
Le principe de cette expérience est de mesurer le moment magnétique d’atomes
individuels en leur faisant traverser un champ magnétique non uniforme (ﬁg-
ure 2.1).
Figure 2.1 – Montage de l’expérience de Stern et Gerlach.
Résultat : le moment magnétique est quantiﬁé, cela signiﬁe qu’il ne peut prendre
qu’un nombre ﬁni de valeurs.
Des atomes d’argent sont émis par le four avec une vitesse parallèle à l’axe
y. L’aimant crée un gradient de champ ∂Bz/∂t < 0.
L’argent est un élément électriquement neutre, paramagnétique : chaque
atome se comporte comme un petit aimant permanent. Le magnétisme de la
matière est dû au moment des particules chargées. Le moment magnétique #»µ
est créé par le mouvement de ces dernières.
5

## Page 10

CHAPITRE 2. L’EXPÉRIENCE STERN ET GERLACH
#»µ interagit avec #»
B, ce qui produit une énergie potentielle de −#»µ · #»
B et, si
#»
B n’est pas uniforme, l’atome subit donc une force
#»
F = ∇(#»µ · #»
B)
(2.1)
avec
Fz ≈µz
∂Bz
∂z
(2.2)
Cette force dévie la trajectoire des atomes. Elle est ﬁxée par l’appareil, donc
la déviation ne dépend que de µz (puisque le champ extérieur est connu).
Cette expérience consiste à mesurer la composant selon z du moment mag-
nétique, à partir du point d’impact. À la sortie du four, il n’y a pas d’orientation
privilégiée pour #»µ : ainsi, selon la mécanique classique, µz peut prendre n’im-
porte quelle valeur entre −∥#»µ∥et ∥#»µ∥: on devrait donc observer une tâche
homogène sur l’écran.
2.2
Résultats
Dans les faits, deux tâches apparaissent sur l’écran, donc µz ne peut prendre
que deux valeurs, ±µB, où µB est le magnéton de Bohr, et qui vaut
µB = ± eℏ
2me
≈9.27 × 10−24 J · T−1
(2.3)
où e est la charge de l’électron et me sa masse.
On sait maintenant que le moment #»µ de l’argent est dû à un électron parmi
les quarante-sept électrons de l’atome, relié au moment cinétique intrinsèque de
l’électron (dit de spin).
On note #»S le moment cinétique de spin (intrinsèque) et on a la relation
#»µ = γ #»S
(2.4)
où γ est le facteur gyromagnétique. Pour un électron, on a
γ = −e
me
(2.5)
d’où
S = ±ℏ
2
(2.6)
Cette expérience montre que le moment magnétique de l’électron et la com-
posante selon z du spin sont quantiﬁés 1. Ce dernier peut prendre deux valeurs :
S = ±ℏ
2
(2.7)
Remarque :
Ici il n’y a aucun eﬀet particulier associé à l’axe z : si nous
renversions l’appareil, on obtiendrait les mêmes résultats avec la composante x
(par exemple). La quantiﬁcation ne dépend pas de l’axe considéré.
1. On parle de "spin up" et de "spin down".
6

## Page 11

CHAPITRE 2. L’EXPÉRIENCE STERN ET GERLACH
2.3
Séquences d’appareil de Stern et Gerlach
Le faisceau traverse plusieurs appareils en série.
2.3.1
Conﬁguration 1
Deux Stern et Gerlach selon z en série (ﬁgure 2.2).
Figure 2.2 – Expérience de Stern et Gerlach — Conﬁguration 1.
À la sortie du deuxième appareil, un seul faisceau émerge.
Conclusion : le premier appareil prépare les atomes dans un état bien déﬁni.
2.3.2
Conﬁguration 2
Deux Stern et Gerlach en série, selon z puis x (ﬁgure 2.3).
Figure 2.3 – Expérience de Stern et Gerlach — Conﬁguration 2.
À la sortie du second appareil, nous obtenons deux faisceaux d’intensité
égale. Nous avons donc une probabilité égale de mesurer ±ℏ/2 pour Sx.
Conclusion : À la sortie du deuxième appareil, deux faisceaux émergent, dont
les états sont Sz+Sx+ et Sz+Sx−.
2.3.3
Conﬁguration 3
Trois Stern et Gerlach en série, selon z puis x et enﬁn z (ﬁgure 2.4).
Figure 2.4 – Expérience de Stern et Gerlach — Conﬁguration 3.
Cette conﬁguration contredit l’hypothèse émise à la ﬁn de l’expérience précé-
dente. #»µ et #»S ont ici un comportement complètement quantique ce qui nous
oblie à abandonner toute intuition classique.
7

## Page 12

CHAPITRE 2. L’EXPÉRIENCE STERN ET GERLACH
Les atomes sortant du premier appareil possèdent un #»µ quantiﬁé selon la
direction z et l’état Sz+ est bien déﬁni. On le note |+⟩2. De même les atomes
du second faisceau sont dans l’état |−⟩. À la sortie du deuxième appareil, #»µ est
quantiﬁé selon x : les deux faisceaux sont respectivement dans les états |+⟩x et
|−⟩x.
Dans le dernier appareil entre l’état |+⟩x et les faisceaux sortant sont dans
les états |−⟩et |+⟩. Il y a donc une relation entre |+⟩x et |−⟩et |+⟩. Quelle
est-elle ? Il s’agit d’une relation vectorielle, qui est
|+⟩x =
1
√
2 |+⟩+ 1
√
2 |−⟩
(2.8)
Ces vecteurs appartiennent à l’espace dit des "états". Il s’agit d’un espace
vectoriel de dimension 2. |+⟩x est une combinaison linéaire des vecteurs |+⟩et
|−⟩. En mécanique quantique, on parle de superposition.
L’égalité des intensités à la sortie du troisième appareil est liée aux coeﬃ-
cients égaux dans la superposition. Si on injecte dans l’état |+⟩x après SG z, la
probabilité d’avoir |+⟩est

1
√
2

2
= 1
2. De même pour |−⟩.
On a aussi
|−⟩x =
1
√
2 |+⟩−1
√
2 |−⟩
(2.9)
Si l’on avait un Stern et Gerlach y, comment peut-on les écrire une superpo-
sition en fonction de |+⟩et |−⟩avec des coeﬃcients égaux en valeur absolue ?
On peut utiliser les nombres complexes.
|+⟩y =
1
√
2 |+⟩+
i
√
2 |−⟩
(2.10a)
|−⟩y =
1
√
2 |+⟩−
i
√
2 |−⟩
(2.10b)
2. Notation de Dirac d’un état.
8

## Page 13

Chapitre 3
Kets, bras et opérateurs
3.1
Espaces des états
En mécanique quantique, un état physique est représenté par un vecteur
d’état dans un espace vectoriel complexe.
Déﬁnition 3.1 (Notation de Dirac). Pour un vecteur d’état, on note |·⟩. On
parle de ket.
Déﬁnition 3.2 (Espace des états). L’espace des états est un espace vectoriel
complexe abstrait, qui contient les vecteurs d’état.
Sa dimension dépend du problème physique considéré.
Exemple 3.1.
1. #»µ de l’électron : dimension 2.
2. Mouvement d’une particule : dimension inﬁnie (il s’agit d’un espace de
Hilbert).
|ψ⟩contient toute l’information sur le système physique : tout ce que l’on
peut mesurer s’obtient à partir de l’expression de |ψ⟩.
Exemple 3.2.
À la sortie du Stern et Gerlach x, on a
|ψ⟩=
1
√
2 |+⟩+ 1
√
2 |−⟩
Proposition 3.1. Soient |ψ⟩et |φ⟩deux états, alors on a les propriétés suiv-
antes :
– Additivité :
|ψ⟩+ |φ⟩= |χ⟩
(3.1)
qui est lui aussi un état.
– Commutativité de la multiplication par un scalaire c ∈C
c |ψ⟩= |ψ⟩c
(3.2)
– Le vecteur nul est 0 et non |0⟩est tel que
|ψ⟩+ 0 = |ψ⟩
(3.3)
9

## Page 14

CHAPITRE 3. KETS, BRAS ET OPÉRATEURS
Déﬁnition 3.3 (Opérateur). Un opérateur transforme un ket |ψ⟩en un autre
ket |φ⟩.
L’action d’un opérateur A sur un ket |ψ⟩s’écrit A |ψ⟩:
A |ψ⟩= |φ⟩
(3.4)
En mécanique quantique, les grandeurs physiques sont représentées par des
opérateurs. Il existe une séparation entre le système et les grandeurs physiques.
Comment faire le lien entre un état |ψ⟩et une grandeur physique A ? Il faut
écrire le vecteur |ψ⟩dans une base dont chaque état correspond à une valeur
déﬁnie de la grandeur A.
Déﬁnition 3.4 (État propre). Soit un opérateur A,alors l’état #  »
ψn est un état
propre de A si
A |ψn⟩= an |ψn⟩
(3.5)
où an est une valeur propre de A.
L’ensemble des valeurs propres d’un opérateur s’appelle le spectre de A.
Exemple 3.3.
Soit l’opérateur Sz associé à la composante selon z du moment cinétique du
spin. Les deux états propres sont |+⟩et |−⟩. Les valeurs propres associées sont
±ℏ/2, car
Sz |±⟩= ±ℏ
2 |±⟩
3.2
Produit scalaire et bras
L’espace des états est muni d’un produit scalaire complexe : on le note
⟨ψ | ϕ⟩, où |ψ⟩et |ϕ⟩sont deux kets.
Proposition 3.2. Soient |ψ⟩et |ϕ⟩deux états, alors
1.
⟨ψ | ϕ⟩= ⟨ϕ | ψ ⟩∗
(3.6)
donc il n’est pas commutatif.
2. ⟨ψ | ϕ⟩est linéaire par rapport à ϕ.
3. Le produit scalaire est déﬁni positif
⟨ψ | ψ ⟩≥0
(3.7)
4.
⟨ψ | ψ ⟩= 0 =⇒|ψ⟩= 0
(3.8)
Deux états sont orthogonaux si leur produit scalaire est nul.
Déﬁnition 3.5 (Bra). À chaque ket |ψ⟩de l’espace des états est associé un
élément ⟨ψ|, appelé bra, de l’espace dual.
Déﬁnition 3.6 (Bracket). Le produit scalaire ⟨ψ | ϕ⟩est un bra ⟨ψ| agissant
agissant sur un ket |ϕ⟩. Le symbole ⟨· | ·⟩est appelé un bracket (c’est à dire un
crochet).
10

## Page 15

CHAPITRE 3. KETS, BRAS ET OPÉRATEURS
Proposition 3.3. Le bra associé au ket |ϕ⟩= λ |ϕ1⟩+µ |ϕ2⟩est |ϕ⟩= λ∗⟨ϕ1|+
µ∗⟨ϕ2|.
Le produit scalaire est donc antilinéaire par rapport au membre de gauche.
Démonstration.
Soit le ket |ϕ⟩= λ |ϕ1⟩+ µ |ϕ2⟩, alors l’action du bra associé sur un ket
ketψ est
⟨ϕ | ψ ⟩= ⟨ψ | ϕ⟩∗
= ⟨ψ | λϕ1 + µϕ2 ⟩∗
= (λ ⟨ψ | ϕ1 ⟩+ µ ⟨ψ | ϕ2 ⟩)∗
= λ∗⟨ψ | ϕ1 ⟩∗+ µ∗⟨ψ | ϕ2 ⟩∗
= λ∗⟨ϕ1 | ψ ⟩+ µ∗⟨ϕ2 | ψ ⟩
= ⟨λ∗ϕ1 + µ∗ϕ2 | ψ ⟩
Déﬁnition 3.7 (Norme). On déﬁnit la norme du ket |ψ⟩par
∥|ψ⟩∥=
p
⟨ψ | ψ ⟩
(3.9)
Déﬁnition 3.8 (Vecteur normé). Un vecteur est dit normé si
⟨ψ | ψ ⟩= 1
(3.10)
En général, on utilise des vecteurs normés.
3.3
Opérateurs
Proposition 3.4. Soient A, B et C trois opérateurs, alors on a les propriétés
suivantes :
1.
A |ψ⟩= B |ψ⟩
∀|ψ⟩=⇒A = B
(3.11)
2.
A |ψ⟩= 0
∀|ψ⟩=⇒A = 0
(3.12)
3. L’addition de deux opérateurs est commutative et associative :
A + B = B + A
(3.13)
A + (B + C) = (A + B) + C
(3.14)
4. Les opérateurs sont linéaires :
A

λ |ϕ1⟩+ µ |ϕ2⟩

= λA |ϕ1⟩+ µA |ϕ2⟩
(3.15)
Un opérateur agit de droite à gauche sur les bras, et de gauche à droite sur
les kets. L’action de A sur un bra ⟨ϕ| est notée ⟨ϕ|A.
La relation qui déﬁnit ⟨ϕ|A est
⟨ϕ|(A |ψ⟩) = (⟨ϕ|A) |ψ⟩= ⟨ϕ|A |ψ⟩
(3.16)
Notation de Dirac : écriture compacte qui contient les mathématiques des
espaces de Hilbert.
11

## Page 16

CHAPITRE 3. KETS, BRAS ET OPÉRATEURS
Déﬁnition 3.9 (Élément de matrice). ⟨ϕ|A |ψ⟩est l’élément de matrice de A
entre ⟨ϕ| et |ψ⟩.
Déﬁnition 3.10 (Opérateur adjoint). Le bra associé à A |ψ⟩est ⟨ψ|A†, où A†
est l’opérateur adjoint de A.
Le produit scalaire de |ϕ⟩et A† |ψ⟩est égal au produit scalaire de |ψ⟩et
A |ϕ⟩.
En règle générale, le dual de A |ψ⟩est diﬀérent de ⟨ψ|A.
Produit d’opérateurs :
AB |ψ⟩= A(B |ψ⟩)
= A |ψ′⟩
En général, AB ̸= BA.
Déﬁnition 3.11. Le commutateur de deux opérateurs est
[A, B] = AB −BA
(3.17)
Si [A, B] = 0, alors A et B commutent.
Déﬁnition 3.12. L’anticommutateur de deux opérateurs est
{A, B} = AB + BA
(3.18)
Proposition 3.5.
(AB)† = B†A†
(3.19)
On a
AB |ψ⟩
dual
−−−→⟨ψ|(AB)†
= (⟨ψ|B†)A†
= ⟨ψ|B†A†
Pour tout |ψ⟩, on a
⟨ϕ|A |ψ⟩∗= ⟨ψ|A† |ϕ⟩
Déﬁnition 3.13. Un opérateur est auto-adjoint (ou hermitien) si
A = A†
(3.20)
Pour un opérateur hermitien, on a donc
⟨ϕ|A |ψ⟩∗= ⟨ψ|A |ϕ⟩
Soit un ket |ϕ⟩et un bra ⟨ψ|, alors |ϕ⟩⟨ψ| est un opérateur. On prend |χ⟩

|ϕ⟩⟨ψ|

|χ⟩= ⟨ψ | χ⟩|ϕ⟩
On a

|ϕ⟩⟨ψ|
†
= |ψ⟩⟨ϕ|
Exemple 3.4.
Soit |+⟩et |−⟩, alors
|+⟩⟨−| |−⟩= |+⟩⟨−| −⟩
| {z }
=1
= |+⟩
12

## Page 17

CHAPITRE 3. KETS, BRAS ET OPÉRATEURS
3.3.1
Exemples d’opérateurs
– Sx, Sy et Sz sont les opérateurs associés aux composantes du moment
cinétique de spin. Opérateur de dimension 2.
– #»S = # »
S1 + # »
S2 est le spin total de deux particules de spin 1. Opérateur de
dimension 4.
– H est l’opérateur hamiltonien associé à l’énergie.
– L’opérateur position associé à ˆx.
– L’opérateur impulsion associé à ˆp.
Tous les opérateurs qui précèdent sont "mesurables", donc hermitiens, mais il
en existe qui ne sont pas hermitiens :
– |+⟩⟨−| = S+.
– Les opérateurs de création et d’annihilation a† et a pour un oscillateur,
où
a† =
rmω
2ℏ

x −
i
mω p

(3.21)
13

## Page 18

CHAPITRE 3. KETS, BRAS ET OPÉRATEURS
14

## Page 19

Chapitre 4
Bases de l’espace des états
et représentation matricielle
4.1
États propres d’un opérateur hermitien
Dans tout ce paragraphe, A sera hermitien, et |ψn⟩un état propre de A.
Déﬁnition 4.1 (Vecteur propre). On a
A |ψn⟩= an |ψn⟩
(4.1)
Proposition 4.1. Les valeurs propres an sont réelles.
Démonstration.
On a les propriétés
an |ψn⟩
dual
−−−→a∗
n⟨ψn| = ⟨ψn|A† = ⟨ψn|A
et
⟨ψn|A |ψn⟩= ⟨ψn|(an |ψn⟩) = an ⟨ψn | ψn ⟩
= (⟨ψn|an) |ψn⟩= a∗
n ⟨ψn | ψn ⟩
d’où
an = a∗
n
(4.2)
donc an est réel.
Proposition 4.2 (Orthogonalité des vecteurs propres). Deux vecteurs propres
associés à des valeurs propres diﬀérentes sont orthogonaux pour un opérateur
hermitien. Si on normalise les états propres |ψn⟩de A, on a
⟨ψp | ψn ⟩= δpn
(4.3)
Les vecteurs propres d’un opérateur hermitien forment une base de l’espace
des états.
15

## Page 20

CHAPITRE 4. BASES DE L’ESPACE DES ÉTATS ET REPRÉSENTATION
MATRICIELLE
Démonstration.
Soient deux états propres |ψp⟩et |ψn⟩auxquels correspondent deux valeurs
propres an et ap. On suppose an ̸= ap, alors
⟨ψp|A = a∗
p⟨ψp| = ap |ψp⟩
A |ψn⟩= an |ψn⟩
⟨ψp|A |ψn⟩= ap ⟨ψp | ψn ⟩= an ⟨ψp | ψn ⟩
(ap −an) ⟨ψp | ψn ⟩= 0
=⇒⟨ψp | ψn ⟩= 0
Déﬁnition 4.2 (Décomposition d’un ket). Tout état |ψ⟩peut s’écrire sous la
forme d’une combinaison linéaire des vecteurs propres, c’est à dire
|ψ⟩=
X
n
cn |ψn⟩
(4.4)
Exemple 4.1 (Spin 1/2).
Pour un spin 1/2
|ψ⟩= c+ |+⟩+ c−|−⟩
avec c+, c−∈C.
On obtient les coeﬃcients ck de la décomposition par
⟨ψk | ψ ⟩=
X
n
cn ⟨ψk | ψn ⟩
=
X
n
cnδkn
= ck
et on peut écrire
|ψ⟩=
X
n
⟨ψn | ψ ⟩
|
{z
}
∈C
|ψn⟩=
X
n
|ψn⟩⟨ψn|
|
{z
}
opérateur
|ψ⟩
|ψ⟩= I |ψ⟩
Déﬁnition 4.3 (Relation de fermeture). On déﬁnit la relation de fermeture par
I =
X
n
|ψn⟩⟨ψn|
(4.5)
et on appelle I opérateur identité.
Exemple 4.2 (Relation entre les produits scalaires et les coeﬃcients).
⟨ψ | ψ ⟩= ⟨ψ|
X
n
|ψn⟩⟨ψn | ψ ⟩
=
X
n
⟨ψ | ψn ⟩⟨ψn | ψ ⟩=
X
n
⟨ψn | ψ ⟩∗⟨ψn | ψ ⟩
=
X
n
|⟨ψn | ψ ⟩|2 =
X
n
|cn|2
16

## Page 21

CHAPITRE 4. BASES DE L’ESPACE DES ÉTATS ET REPRÉSENTATION
MATRICIELLE
Exemple 4.3.
Soient ψ =
X
n
cn |ψn⟩et ϕ =
X
n
dn |ϕn⟩, alors
⟨ϕ | ψ ⟩= ⟨ϕ|
X
n
|ψn⟩⟨ψn | ψ ⟩
=
X
n
⟨ϕ | ψn ⟩⟨ψn | ψ ⟩
=
X
n
d∗
ncn
Un vecteur est normé si P
n
|cn|2 = 1.
Déﬁnition 4.4. L’opérateur |ψn⟩⟨ψn| est appelé projecteur associé à l’état
|ψ⟩n, c’est à dire
|ψn⟩|ψn⟩⟨ψn| = cn |ψn⟩
(4.6)
Il sélectionne dans |ψ⟩le terme en |ψn⟩.
Exemple 4.4 (Spin 1/2).
Spin 1/2 :
I = |+⟩⟨+| + |−⟩⟨−|
4.1.1
Représentation matricielle
Le produit scalaire ⟨ϕ | ψ ⟩peut s’écrire
⟨ϕ | ψ ⟩=
X
n
d∗
ncn
=
 d∗
1
· · ·
d∗
1




c1
...
cn



On note aussi
⟨ϕ| =
 ⟨ψ1 | ϕ⟩∗
· · ·
⟨ψn | ϕ⟩∗
(4.7)
le bra ⟨ϕ| et
|ψ⟩=



⟨ψ1 | ψ ⟩
...
⟨ψn | ψ ⟩



(4.8)
le ket |ψ⟩.
Soit un opérateur A, alors
A =
X
m
X
n
|ψm⟩⟨ψm|A |ψn⟩
|
{z
}
∈C
⟨ψn|
=
X
m,n
⟨ψm|A |ψn⟩|ψm⟩⟨ψn|
Dans un espace de Hilbert de dimension N, il y a N 2 éléments de matrice
de la forme ⟨ψm|A |ψn⟩. La matrice est de taille n × m (m indice de ligne et n
indice de colonne).
17

## Page 22

CHAPITRE 4. BASES DE L’ESPACE DES ÉTATS ET REPRÉSENTATION
MATRICIELLE
On note
Amn = ⟨ψm|A |ψn⟩
(4.9)
et on a, dans la base des |ψn⟩
A =




⟨ψ1|A |ψ1⟩
⟨ψ1|A |ψ2⟩
· · ·
⟨ψ2|A |ψ1⟩
...
...
⟨ψm|A |ψn⟩




On a
⟨ψm|A |ψn⟩= ⟨ψn|A† |ψm⟩∗
d’où
Amn = (A†
nm)∗
(4.10)
Pour un opérateur hermitien, on obtient
A†
nm = Anm = A∗
mn
(4.11)
L’opérateur C = AB est représenté dans la base |ψn⟩par le produit de la
matrice représentant A et de celle représentant B.
Exemple 4.5.
|ϕ⟩= A |ψ⟩=
X
n
dn |ψn⟩
Les composantes de |ϕ⟩sur la base des |ψn⟩sont
dn = ⟨ψn | ϕ⟩= ⟨ψn|A |ψ⟩
=
X
m
⟨ψn|A |ψm⟩⟨ψm | ψ ⟩
=
X
m
Anmcm
18

## Page 23

Chapitre 5
Mesures et grandeurs
physiques
5.1
Mesure en mécanique quantique
Comment faire le lien entre |ψ⟩et la valeur d’une grandeur physique à l’aide
des opérateurs ?
Postulat 5.1. Pour ce faire, on pose plusieurs postulats :
– Toute grandeur physique A est associée à un opérateur hermitien, que l’on
notera ˆA, et agissant dans l’espace de Hilbert des états.
– Les seuls résultats possibles d’une mesure de la grandeur A sont les valeurs
propres de l’opérateur associé.
– La probabilité d’obtenir la valeur propre an de vecteur propre |ψ⟩n est
égale à |⟨ψn | ψ ⟩|2.
En écrivant cela, on fait l’hypothèse que les vecteurs propres sont normés et
que les valeurs propres an ne sont pas dégénérées.
Déﬁnition 5.1 (Amplitude de probabilité). On déﬁnit l’amplitude de proba-
bilité cn par
cn = ⟨ψn | ψ ⟩
(5.1)
Proposition 5.1. La somme des probabilités de tous les résultats possibles est
X
n
|cn|2 = 1
(5.2)
Démonstration.
D’après (4.4), on déduit que la probabilité de mesure de an est
| ⟨ψn | ψ ⟩|2 =
⟨ψn|
* X
m
cm | ψm
+
2
=

X
m
cm ⟨ψn | ψm ⟩

2
= |cn|2
19

## Page 24

CHAPITRE 5. MESURES ET GRANDEURS PHYSIQUES
Remarques :
1. L’amplitude est un nombre complexe, au contraire de la probabilité.
2. La mesure est aléatoire. La loi de probabilité est bien déﬁnie (nombre réel
positif).
3. La mesure individuelle ne donne pas toute l’information disponible : il est
impossible de remonter aux lois statistiques.
On obtient donc la probabilité grâce à un très grand nombre de mesures sur
des systèmes identiques (caractérisés par |ψ⟩).
Si |ψ⟩= |ψn⟩alors la mesure de A donne an avec une probabilité 1. |ψn⟩est
un état avec une valeur de A bien déﬁnie (repensez à l’expérience du Stern et
Gerlach).
Le plus souvent, la mesure est destructrice.
Déﬁnition 5.2 (Mesure projective). Une mesure idéale est une mesure projec-
tive. C’est à dire que si la mesure de A donne la valeur propre an immédiatement
après la mesure, le système est dans l’état ψn associé à an.
Remarque : On appelle parfois cette loi la loi de réduction du paquet d’ondes.
C’est une manière de préparer un état quantique bien déterminé.
5.1.1
Cas de valeurs propres dégénérées
Supposons qu’il existe plusieurs |ψn⟩tels que A |ψn⟩= an |ψn⟩. On les note
|ψn,i⟩, avec i ∈J1, g(n)K, où g(n) est l’ordre de dégénérescence. Alors
|ψ⟩=
X
n


g(n)
X
i
cn,i |ψn,i⟩


et la probabilité de mesurer an est
g(n)
X
i=1
|cn,i|2 =
g(n)
X
i=1
 ⟨ψn,i | ψ ⟩

2
(5.3)
Proposition 5.2 (Valeur moyenne). La valeur moyenne de A dans l’état |ψn⟩
est donnée par par
⟨A⟩ψ = ⟨ψ|A |ψ⟩=
X
n
|cn|2an
(5.4)
Démonstration.
⟨A⟩ψ = ⟨ψ|A |ψ⟩
= ⟨ψ|A
X
n
|ψn⟩⟨ψn | ψ ⟩= ⟨ψ|
X
n
A |ψn⟩⟨ψn | ψ ⟩
= ⟨ψ|
X
n
an |ψn⟩⟨ψn | ψ ⟩=
X
n
an ⟨ψ | ψn ⟩⟨ψn | ψ ⟩
=
X
n
an
 ⟨ψn | ψ ⟩

2
=
X
n
|cn|2an
Il s’agit de la somme des valeurs possibles pondérées par leur probabilité.
20

## Page 25

CHAPITRE 5. MESURES ET GRANDEURS PHYSIQUES
5.2
Superposition
Soient A et B deux grandeurs physiques avec |ψn⟩un état propre de A et
|χn⟩un état propre de B. Soit |ψ⟩un état du système.
– |ψ⟩= |ψ1⟩, mesure de B : bn probabilité
 ⟨χn | ψ1 ⟩

2
.
– |ψ⟩= |ψ2⟩, mesure de B : bn probabilité
 ⟨χn | ψ2 ⟩

2
.
Alors si |ψ⟩= λ1 |ψ1⟩+ λ2 |ψ2⟩, avec |λ1|2 + |λ2|2 = 1.
Mesure de B : bn probabilité
 ⟨χn | ψ ⟩

2
=
 ⟨χn | λ1 |ψ1⟩+ λ2 |ψ2⟩⟩

2
=
λ1 ⟨χn | ψ1 ⟩+ λ2 ⟨χn | ψ2 ⟩

2
=

λ1 ⟨χn | ψ1 ⟩+ λ2 ⟨χn | ψ2 ⟩

λ∗
1 ⟨ψ1 | χn ⟩+ λ∗
2 ⟨ψ2 | χn ⟩

= |λ1|2 ⟨χn | ψ1 ⟩

2
+ |λ2|2 ⟨χn | ψ2 ⟩

2
+ 2ℜ

λ1λ∗
2 ⟨χn | ψ1 ⟩⟨ψ2 | χn ⟩

|
{z
}
terme d’interférences quantiques
Les phases λ1 et λ∗
2 comptent. On somme toujours les amplitudes et jamais les
probabilités.
5.3
Grandeurs compatibles
Déﬁnition 5.3. Soient A et B deux grandeurs, alors si
– [A, B] = 0, elles sont compatibles.
– [A, B] ̸= 0, elles sont incompatibles.
Proposition 5.3. Les vecteurs propres de deux grandeurs compatibles sont
communs.
AB |ψn⟩= BA |ψn⟩= anB |ψn⟩
donc B |ψn⟩est un état propre de A de valeur propre an →B |ψn⟩∝|ψn⟩, donc
|ψn⟩est un état propre de B.
Si an est dégénérée, B |ψn⟩appartient au sous-espace Ean des états propres
de A de valeurs an.
Dans Ean, il existe une base d’états propres de B, aussi états propres de A.
On peut construire une base de l’espace de Hilbert constituée d’états propres
communs à A et B. Si la base est unique : A et B est un ensemble complet
d’obsevables qui commutent. Parfois il faut {A, B, C, . . .} opérateurs.
Exemple 5.1.
– spin 1/2 : Sz ou Sy ou Sx
– oscillateur harmonique 1D : H (hamiltonien)
– états atomiques : H, L2, Lz, Sz
21

## Page 26

CHAPITRE 5. MESURES ET GRANDEURS PHYSIQUES
5.3.1
Mesure de grandeurs compatibles
Si on mesure A →B →A, la mesure de B ne perturbe pas la mesure de A.
Dans le cas de grandeurs compatibles, les propriétés statistiques des mesures
sont indépendantes. Il est possible de mesurer A et B.
5.4
Inégalités de Heisenberg
On a [A, B] ̸= 0. Les états propres de A sont diﬀérents de ceux de B. Il n’est
pas possible de mesurer simultanément A et B.
Déﬁnition 5.4. On déﬁnit la ﬂuctuation d’une grandeur A, notée ∆A, par
∆A2 =
D A −⟨A⟩
2E
=

A2
−⟨A⟩2
(5.5)
On montre la seconde forme par
∆A2 =
D A −⟨A⟩
2E
=
D
A2 −2A ⟨A⟩+ ⟨A⟩2E
=

A2
−2 ⟨A⟩2 + ⟨A⟩2
=

A2
−⟨A⟩2
Proposition 5.4 (Inégalités de Heisenberg). Soient A et B deux grandeurs
incompatibles, alors
∆A∆B ≥1
2
 ⟨[A, B]⟩

(5.6)
Démonstration.
Soit un état |ψ⟩. On a
∆A2 = ⟨ψ|A2 |ψ⟩−⟨ψ|A |ψ⟩2
On notera
A −⟨A⟩= ˆA −⟨A⟩id
On écrit [A, B] = C et on déﬁnit
A′ = ˆA −⟨A⟩id
B′ = ˆB −⟨B⟩id
⟨ψ|A′ 2 |ψ⟩= ∆A2
⟨ψ|B′ 2 |ψ⟩= ∆B2
On calcule la norme de ⟨A′ + λB′ | ψ ⟩(avec λ ∈R)
 ⟨A′ + λB′ | ψ ⟩

2
= ⟨ψ|(A′ + λB′)(A′ + λB′) |ψ⟩
= ⟨ψ|A′ 2 |ψ⟩+ λ2⟨ψ|B′ 2 |ψ⟩+ iλ⟨ψ|A′B′ −B′A′ |ψ⟩
= ∆A2 + λ2∆B2 + iλ ⟨[A′, B′]⟩ψ ≥0
22

## Page 27

CHAPITRE 5. MESURES ET GRANDEURS PHYSIQUES
A′ et B′ sont hermitiens, donc i[A′, B′] est hermitien et i ⟨[A′, B′]⟩est réel. On
a [A′, B′] = [A, B].
C’est un binôme en λ, positif, donc le discriminant est négatif.
⟨[A′, B′]⟩2 −4∆A2∆B2 ≤0
∆A2∆B2 ≥⟨[A′, B′]⟩2
4
La forme la plus connue est celle reliant x, p :
∆x∆p ≥ℏ
2
(5.7)
car [x, p] = iℏ.
Exemple 5.2 (Oscillateur harmonique).
On a
H = 1
2 mω2x2 + p2
2m
Soit |ϕn⟩un état propre de H, alors
H |ϕn⟩=

n + 1
2

ℏω |ϕn⟩
Dans la base des |ϕn⟩on a










0
−i
0
i
...
−i
√
2
...
0
i
√
2
...
−i
√
3
...
i
√
3
...
...
...
...
...










qui est une matrice inﬁnie. On a
⟨p⟩n = ⟨ϕn|p |ϕn⟩= 0
mais on peut montrer que
⟨ϕn|p2 |ϕn⟩=

n + 1
2

mℏω
23

## Page 28

CHAPITRE 5. MESURES ET GRANDEURS PHYSIQUES
24

## Page 29

Chapitre 6
Évolution temporelle
Quelle est l’évolution d’un ket |ψ⟩représentant un état physique avec le
temps ? On note |ψ(t)⟩l’état |ψ⟩au temps t.
Postulat 6.1 (Équation de Schrödinger).
iℏd
dt |ψ(t)⟩= H |ψ⟩
(6.1)
avec H = ˆH est l’opérateur hamiltonien associé à l’énergie du système.
Déﬁnition 6.1 (État stationnaire). Un état stationnaire est un état propre de
H, c’est à dire
H |ψn⟩= En |ψn⟩
(6.2)
iℏd
dt |ψn(t)⟩= En |ψn(t)⟩
d
dt |ψn(t)⟩= −iEn
ℏ
|ψn(t)⟩
On peut écrire |ψn(t)⟩dans une base d’états propres |ϕn⟩(4.4) et
d
dt
X
k
ck(t) |ϕk⟩= −iEn
ℏ
X
k
ck(t) |ϕk⟩
=⇒d
dtck(t) = −iEn
ℏ
ck(t)
d’où
ck(t) = ck(0) exp

−iEnt
ℏ

(6.3)
donc
|ψn(t)⟩=
X
k
ck(0) exp

−iEnt
ℏ

|ϕk⟩
|ψn(t)⟩= exp

−iEnt
ℏ

|ψn(0)⟩
(6.4)
25

## Page 30

CHAPITRE 6. ÉVOLUTION TEMPORELLE
L’état stationnaire à t est le même qu’à t = 0 avec un facteur de phase.
Soit |ψ⟩quelconque dans la base des |ψn⟩, alors
|ψ(0)⟩=
X
n
cn |ψn(0)⟩
d’où ﬁnalement
|ψ(t)⟩=
X
n
cn |ψn(t)⟩=
X
n
cn exp

−iEnt
ℏ

|ψn(0)⟩
(6.5)
Exemple 6.1.
Soient |ψ⟩1 , |ψ⟩2 , |ψ⟩0. On a
|ψ(0)⟩=
1
√
3 |ψ1⟩+
r
2
3 |ψ2⟩
|ψ(t)⟩=
1
√
3 exp

−iE1t
ℏ

|ψ1⟩+
r
2
3 exp

−iE2t
ℏ

|ψ2⟩
Remarques :
1. Le temps est un paramètre et non une grandeur physique que l’on mesure :
aucun opérateur ne lui est associé.
2. Les valeurs moyennes d’une superposition peuvent varier dans le temps.
26

## Page 31

Chapitre 7
Produit tensoriel d’espaces
d’états
Nécessaire : une particule à plusieurs degrés de liberté : position et spin,
trois axes x, y et z. Plusieurs particules : deux spins 1/2.
Déﬁnition 7.1 (Degré de liberté). Un degré de liberté est une grandeur physique
nécessaire à la description du système.
Exemple 7.1.
Le spin est un degré de liberté.
Déﬁnition 7.2 (Produit tensoriel). Soient EA et EB deux espaces de dimensions
respectives NA et NB. On déﬁnit le produit tensoriel de EA par EB par
E = EA ⊗EB
(7.1)
Soient |ψA⟩∈EA, |ψB⟩∈EB, alors on déﬁnit |ψ⟩∈E par
|ψ⟩= |ψA⟩⊗|ψB⟩= |ψA⟩|ψB⟩
(7.2)
Si |u⟩i et |v⟩j sont des bases respectivement de EA et EB, alors |u⟩i |v⟩j est
une base de E.
Exemple 7.2 (Deux spins 1/2).
Soient (|+⟩a , |−⟩a) et (|+⟩b , |−⟩b),
×
×

. Alors une base de E est
(|+⟩a |+⟩b , |+⟩a |−⟩b , |−⟩a |+⟩b , |−⟩a |−⟩b)
Soient
|ψa⟩=
X
i
ci |ui⟩
|ψb⟩=
X
j
dj |vj⟩
alors
|ψa⟩|ψb⟩=
X
i,j
cidj |ui⟩|vj⟩
27

## Page 32

CHAPITRE 7. PRODUIT TENSORIEL D’ESPACES D’ÉTATS
Déﬁnition 7.3 (États intriqués). Il existe des états de E du type |ψ⟩=
P
i,j
ai,j |ui⟩|vj⟩qui ne peuvent s’écrire comme un produit |ψa⟩⊗|ψb⟩. On parle
d’états intriqués 1.
Exemple 7.3 (Deux spins 1/2).
|ψ⟩=
1
√
2 |+⟩a |−⟩b + 1
√
2 |−⟩a |+⟩b
Proposition 7.1 (Produit tensoriel d’opérateurs). Soient A dans EA et B dans
EB, alors
(A ⊗B) |ψA⟩|ψB⟩= (A |ψA⟩) ⊗(B |ψB⟩)
(7.3)
Exemple 7.4 (Deux spins 1/2).
Sa ⊗Sb |ψ⟩a |ψ⟩b = A |ψ⟩a ⊗B |ψ⟩b
Proposition 7.2 (Prolongement d’opérateurs). On prolonge les opérateurs A ∈
EA et B ∈EB par
– ˜A = A ⊗idB
– ˜B = idA ⊗B
Proposition 7.3 (Produit scalaire). Soient |ψA⟩|ψB⟩et |ψ′
A⟩|ψ′
B⟩

|ψA⟩|ψB⟩

|ψ′
A⟩|ψ′
B⟩

= ⟨ψ′
A | ψA ⟩⟨ψ′
B | ψB ⟩
1. "Entangled" en anglais.
28

## Page 33

Chapitre 8
Retour sur le spin 1/2
En dimension 2, on considère la base des états propres de Sz. Elle est notée
(|+⟩, |−⟩) avec
|+⟩=
 1
0
|−⟩=
 0
1
(8.1)
On écrit alors la matrice
Sz = ℏ
2
1
0
0
−1

(8.2)
On veut trouver l’expression de l’état propre selon x noté |+⟩x. On a
|⟨+ | +⟩x|2 = 1
2
|⟨−| −⟩x|2 = 1
2
donc |+⟩x = α |+⟩+ β |−⟩avec |α|2 = |β|2 = 1/2.
|+⟩x =
1
√
2 |+⟩+ 1
√
2 eiδ |−⟩
et x ⟨+ | −⟩x = 0 car |−⟩x et |+⟩x sont orthogonaux. Donc
|−⟩x =
1
√
2 |+⟩−1
√
2 eiδ |−⟩
et donc
Sx = ℏ
2 |+⟩x x⟨+| −ℏ
2 |−⟩x x⟨−|
= ℏ
2 e−iδ |+⟩⟨−| + ℏ
2 eiδ |−⟩⟨+|
= ℏ
2
 0
e−iδ
eiδ
0

De meme pour
Sy = ℏ
2
 0
e−iγ
eiγ
0

29

## Page 34

CHAPITRE 8. RETOUR SUR LE SPIN 1/2
On a aussi les équations
|y ⟨+ | +⟩x |2 = |y ⟨−| +⟩x |2 = 1
2
⇐⇒

1
2 + 1
2 ei(δ−γ)
 =

1
2 −1
2 ei(δ−γ)
 =
1
√
2
=⇒δ −γ = ±π
2
On choisit δ = 0 et γ = π/2. D’où
Sx = ℏ
2

0
1
1
0

Sy = ℏ
2

0
−i
i
0

Sx et Sy sont incompatibles :
[Sx, Sy] = iℏSz
30

## Page 35

Deuxième partie
Mécanique ondulatoire
31

## Page 37

Chapitre 9
Relations de commutation
canonique
On s’intéresse à la description quantique du mouvement d’une particule.
On décrit le déplacement à une dimension selon un axe x.
– x : position ;
– ˆx : opérateur position ;
– |x⟩: état propre de l’opérateur ˆx de valeur propre x ;
– ˆp : opérateur impulsion.
Si les forces dérivent d’un potentiel, ˆp est l’opérateur associé à mv.
ˆx et ˆp obéissent à
[ˆx, ˆp] = iℏid
(9.1)
Déﬁnition 9.1 (Relation de commutation).
[x, p] = iℏ
(9.2)
On construit un opérateur eiaˆp/ℏavec a ∈R. On peut montrer que
[ˆx, ˆp] = iℏid −→[ˆx, eiaˆp/ℏ] = −a eiaˆp/ℏ
ˆx eiaˆp/ℏ= eiaˆp/ℏˆx −a eiaˆp/ℏ
= eiaˆp/ℏ(ˆx −a id)
et l’action de ˆx eiaˆp/ℏsur |x⟩est
ˆx eiaˆp/ℏ|x⟩= eiaˆp/ℏ(ˆx −a id) |x⟩
= eiaˆp/ℏ(ˆx |x⟩−a |x⟩)
= eiaˆp/ℏ(x −a) |x⟩
= (x −a) eiaˆp/ℏ|x⟩
Ainsi eiaˆp/ℏ|x⟩est un état propre de ˆx de valeur propre (x −a). ˆx est un
opérateur à spectre continu dans un espace de Hilbert de dimension inﬁnie 1 :
|ψ⟩=
Z ∞
−∞
|x⟩⟨x | ψ ⟩dx
(9.3)
1. La somme discrète est remplacée par une intégrale.
33

## Page 38

CHAPITRE 9. RELATIONS DE COMMUTATION CANONIQUE
|+⟩est donc une base indexée par un indice x continu.
La relation de fermeture est
Z ∞
−∞
|x⟩⟨x|dx = id
(9.4)
et la relation d’orthonormalisation devient
⟨x | x′ ⟩= δ(x −x′)
(9.5)
34

## Page 39

Chapitre 10
Fonction d’onde
Déﬁnition 10.1 (Fonction d’onde). On déﬁnit la fonction d’onde pour un état
|ψ⟩par
ψ(x) = ⟨x | ψ ⟩
(10.1)
Il s’agit d’un nombre complexe. Il s’agit du coeﬃcient de |ψ⟩dans la base
|x⟩. On l’appelle aussi fonction d’onde en représentation x.
|x⟩est un état de position bien déﬁni et égale à x, tandis que ψ(x) est une
amplitude de probabilité :
|ψ(x)|2 = | ⟨x | ψ ⟩|2
est la probabilité (densité) de présence. |ψ(x)|2dx correspond à la probabilité
de trouver la particule dans un intervalle dx. On a donc
Z ∞
−∞
|ψ(x)|2dx = 1
(10.2)
si ψ(x) est normée.
L’action de ˆx sur |ψ⟩est ˆx |ψ⟩. La fonction d’onde correspondante ⟨x|ˆx |ψ⟩
mais ˆx |x⟩= x |x⟩donc ⟨x|ˆx = ⟨x|x et
⟨x|ˆx |ψ⟩= ⟨x|x |ψ⟩
= x ⟨x | y ⟩
= xψ(x)
L’action de ˆx sur ψ(x) correspond à la multiplication par x.
⟨ϕ | ψ ⟩=
Z ∞
−∞
⟨ϕ | x⟩⟨x | ψ ⟩dx
=
Z ∞
−∞
ϕ(x)∗ψ(x)dx
Cherchons l’action de ˆp. On a un opérateur
eiaˆp/ℏ= id +iεˆp
ℏ+ O(ε2)
35

## Page 40

CHAPITRE 10. FONCTION D’ONDE
avec ε petit, donc
eiaˆp/ℏ|ψ⟩= |ψ⟩+ iεˆp
ℏ|ψ⟩+ O(ε2)
La fonction d’onde associée est
⟨x| eiaˆp/ℏ|ψ⟩
= ψ(x) + iε
ℏ⟨x|ˆp |ψ⟩+ O(ε2)
=
D
x
 eiaˆp/ℏE
|ψ⟩
= ⟨x + ε | ψ ⟩
= ψ(x + ε)
car
e−iεˆp/ℏ|x⟩= |x + ε⟩
eiεˆp/ℏ|x⟩= |x −ε⟩
⟨x + ε| = ⟨x| eiεˆp/ℏ
donc
⟨x|ˆp |ψ⟩= lim
ε→0
ℏ
i
ψ(x + ε) −ψ(x)
ε
ce qui donne
⟨x|ˆp |ψ⟩= ℏ
i
dψ
dx
(10.3)
36

## Page 41

Chapitre 11
Particule libre
Soit une particule de masse m dont l’énergie potentielle nulle. Le problème
est à une dimension x. Son hamiltonien est donné par
H = p2
2m
(11.1)
On cherche les états stationnaires (c’est à dire les états propres de H) :
Hψ(x) = Eψ(x)
p2
2mψ = Eψ
1
2m
ℏ
i
d
dx
ℏ
i
dψ
dx

= Eψ
−ℏ2
2m
d2ψ
dx2 = Eψ
On obtient l’équation diﬀérentielle
d2ψ
dx2 = −2mE
ℏ2
ψ
(11.2)
On pose
k2 = 2mE
ℏ2
(11.3)
ce qui donne
d2ψ
dx2 + k2ψ = 0
(11.4)
La solution de l’équation est
ψk(x) = c eikx
On choisit généralement
c =
1
√
2π
Finalement, les fonctions propres du hamiltonien sont donc de la forme
ψk(x) =
1
√
2π eikx
(11.5)
37

## Page 42

CHAPITRE 11. PARTICULE LIBRE
Si on fait l’analogie avec la mécanique classique, ces fonctions correspondent à
des ondes planes. k peut prendre toutes les valeurs comprises entre −∞et ∞:
il n’y a pas de quantiﬁcation.
Calculons maintenant ˆpψk(x) :
ˆpψk(x) = ℏ
i
d
dx

1
√
2π eikx

= ℏk
1
√
2π eikx
= ℏkψk(x)
Ainsi, ψk(x) est fonction propre de ˆp. Le vecteur propre associé est ℏk.
On peut aussi écrire une autre formulation de ψk :
ψp(x) =
1
√
2πℏ
eipx/ℏ
(11.6)
Il s’agit de la fonction d’onde associée à l’état |p⟩.
Calculons aussi ⟨ψk′ | ψk ⟩:
⟨ψk′ | ψk ⟩=
Z ∞
−∞
1
√
2π e−ik′x
1
√
2π e−ikxdx
= 1
2π
Z
ei(k−k′)xdx
Si à t = 0 on a
ψ(x, 0) =
1
√
2π eikx
alors
ψ(x, t) =
1
√
2π eikx e−iEt/ℏ=
1
√
2π ei(kx−ωt)
(11.7)
car ψ est un état stationnaire et en utilisant l’énergie qui est donnée par
E = ℏ2k2
2m
(11.8)
et
ω = E
ℏ
Pour une particule libre, la solution générale à (11.4) est donnée par une
superposition d’ondes planes :
ψ(x, t) =
1
√
2πℏ
Z ∞
−∞
˜ψ(p) ei(px−Et)/ℏdp
(11.9)
Si on représente une onde plane, elle correspond à une valeur bien déﬁnie de
p. Si on calcule
|ψk(x)|2 = 1
2π = cste
Cette probabilité est indépendante de x, donc même si l’impulsion est parfaite-
ment déﬁnie, la particule est délocalisée. Ceci est dû aux inégalités de Heisenberg
(5.6) :
∆x∆p ≥ℏ
2
∆p = 0 =⇒∆x →∞
38

## Page 43

Chapitre 12
Base des ondes planes
(11.5) est la base de l’espace des fonctions d’onde :
ψ(x) =
1
√
2π eikx
De fait, on a
⟨ψk′ | ψk ⟩= δ(k −k′)
(12.1)
où δ est la distribution de Dirac. On a les propriétés suivantes :
δ(x) = 0
x ̸= 0
Z ∞
−∞
f(x)δ(x)dx = f(0)
(12.2a)
Z ∞
−∞
f(x)δ(x −x0)dx = f(x0)
(12.2b)
Z ∞
−∞
δ(x)dx = 1
(12.2c)
On a
δ(k) = 1
2π
Z ∞
−∞
e−ikxdx
δ(p) =
1
2πℏ
Z ∞
−∞
e−ipx/ℏdx
|φk(x)|2 = 1
2π −→
Z ∞
−∞
|φk(x)|2dx
diverge
φk(x) ne représente pas un état physique car il n’appartient pas à l’espace de
Hilbert, et de même pour |k⟩et |p⟩.
Soit ψ(x) un état stationnaire, et φp(x) une base continue, alors
ψ(x) =
Z ∞
−∞
˜ψ(p)φp(x)dp =
1
√
2πℏ
Z ∞
−∞
˜ψ(p) eipx/ℏdp
Il s’agit de la transformée de Fourier de ˜ψ(p). De même, on a
˜ψ(p) =
1
√
2πℏ
Z ∞
−∞
ψ(x) e−ipx/ℏdx = F[ψ(x)]
39

## Page 44

CHAPITRE 12. BASE DES ONDES PLANES
Interprétation de ˜ψ(p) :
˜ψ(p) =
Z ∞
−∞
φ∗
p(x)ψ(x)dx
or
ψ(x) = ⟨x | ψ ⟩
φp(x) = ⟨x | p⟩=⇒φ∗
p(x) = ⟨p | x⟩
donc
˜ψ(p) =
Z ∞
−∞
⟨p | x⟩⟨x | ψ ⟩dx
= ⟨p| id |ψ⟩= ⟨p | ψ ⟩
en introduisant la relation de fermeture (4.5). Ainsi ˜ψ(p) est la composante de
l’état |ψ⟩dans la base continue |p⟩d’états propres de ˆp.
Quelque soit la base choisie, on a un même état |ψ⟩:
|ψ⟩=
Z ∞
−∞
ψ(x) |x⟩dx
=
Z ∞
−∞
˜ψ(p) |p⟩dp
Exemple 12.1.
La base des ondes planes permet d’étudier :
– les électrons dans les solides, les métaux et les semiconducteurs ;
– l’eﬀet tunnel à travers une barrière ;
– les interférences quantiques.
40

## Page 45

Chapitre 13
Particules dans une boite
On considère un problème à une dimension : considérons un puit de potentiel
inﬁni ; cela signiﬁe que
– V (x) = 0 si 0 ≤x ≤L ;
– V (x) = ∞sinon.
La particule est conﬁnée dans le puits.
Le hamiltonien entre 0 et L est
H = p2
2m
(13.1)
On a de plus ψ(x) = 0 en dehors des puits. La continuité aux limites donne
ψ(0) = ψ(L) = 0
(13.2)
On utilise l’équation de Schrödinger (6.2) :
Hψ = Eψ =⇒d2ψ
dx2 = −k2ψ
0 ≤x ≤L
avec
E = ℏ2k2
2m
Alors la solution générale est
ψ(x) = A cos kx + B sin kx
(13.3)
et les conditions aux limites donnent
ψ(0) = 0 =⇒A = 0
ψ(L) = B sin(kL) = 0 =⇒kL = nπ
n ∈N
c’est à dire
k = nπ
L
n ∈N
(13.4)
d’où
ψ(x) = B sin
nπ
L x

(13.5)
41

## Page 46

CHAPITRE 13. PARTICULES DANS UNE BOITE
On détermine la constante B par la normalisation de ψ :
Z ∞
−∞
|ψ(x)|2 dx =
Z L
0
sin2 nπ
L x

dx
= |B|2 L
2
= 1
d’où
B =
r
2
L
(13.6)
Les fonctions d’onde des états stationnaires sont
ψn(x) =
r
2
L sin
nπx
L

(13.7)
avec
E = En = ℏ2n2π2
2mL2
(13.8)
Il y a une quantiﬁcation de l’énergie et
En ∝n2
(13.9)
Les niveaux s’écartent si L diminue et se resserrent si L augmente (ﬁgure 13.1).
Figure 13.1 – Niveaux d’énergie pour une particule dans une boite.
42

## Page 47

Chapitre 14
Courant de probabilité
Soit ψ(x, t), normé, à l’instant temps t. On a par déﬁnition
ψ(x, t) = ⟨x | ψ(t)⟩
|ψ(x, t)|2 = ψ∗(x, t)ψ(x, t)
où la seconde équation est la densité de probabilité de présence en x au temps
t.
Proposition 14.1. Il y a conservation de la probabilité :
Z ∞
−∞
|ψ(x, t)|2 dx = 1
(14.1)
14.1
Forme locale de conservation
Déﬁnition 14.1. On déﬁnit la densité de probabilité ρ(x, t) par
ρ(x, t) = ψ(x, t)ψ∗(x, t)
(14.2)
Déﬁnition 14.2. On déﬁnit le courant de probabilité J(x, t) (ou densité de
courant de probabilité) par
J(x, t) =
ℏ
2mi
∂ψ
∂x ψ∗−ψ ∂ψ∗
∂x

(14.3)
Proposition 14.2. La forme locale de conservation de la probabilité est
∂ρ
∂t + ∂J
∂x = 0
(14.4)
Démonstration.
Soit ρ(x, t) = ψ∗(x, t)ψ(x, t), alors on peut écrire
∂ρ
∂t = ∂ψ∗(x, t)
∂t
ψ(x, t) + ∂ψ(x, t)
∂t
ψ∗(x, t)
43

## Page 48

CHAPITRE 14. COURANT DE PROBABILITÉ
or l’équation de Schrödinger donne
iℏ∂ψ
∂t = ˆHψ = −ℏ2
2m
∂2ψ
∂x2 + V (x)ψ
En remplaçant, on trouve
∂ρ
∂t = −1
iℏ
−ℏ2
2m
∂2ψ∗
∂x2 + V (x)ψ∗

ψ + ψ∗
−ℏ2
2m
∂2ψ
∂x2 + V (x)ψ

= 1
iℏ
ℏ2
2m
∂2ψ∗
∂x2 ψ −ψ∗∂2ψ
∂x2

= iℏ
2m
∂2ψ
∂x2 ψ∗−ψ ∂2ψ∗
∂x2

On en déduit
∂ρ
∂t +
ℏ
2mi
∂2ψ
∂x2 ψ∗−ψ ∂2ψ∗
∂x2

= 0
qui peut se récrire
∂ρ
∂t +
ℏ
2mi
∂
∂x
∂ψ
∂x ψ∗−ψ ∂ψ∗
∂x

= 0
Exemple 14.1 (État stationnaire).
Pour un état stationnaire :
ψ = ψ0 e−iEr/ℏ
|ψ(x, t)|2 = |ψ(x, 0)|2 = cste
∂ρ
∂t = 0 =⇒∂J
∂x = 0
Le courant de probabilité est indépendant de x.
Exemple 14.2 (Onde plane).
COnsidérons une onde plane ψ(x, t) = A eikx−iEt/ℏ, alors
J =
ℏ
2mi(ik |A|2 −(−ik) |A|2) = ℏk
m |A|2
On a p = ℏk pour une onde plane, et ℏk/m = p/m est la vitesse de propagation
de cette onde. On peut interpréter J comme un ﬂux ininterrompu de particules.
La propagation se fait dans le sens des x positifs si ψk(x) ∝eikx, et dans le
sens des x négatifs si ψk(x) ∝e−ikx, avec k > 0.
44

## Page 49

Chapitre 15
Eﬀet tunnel
15.1
Particule dans un potentiel
Soit un potentiel V (x) par morceaux formé de marches successives (ﬁg-
ure 15.1).
Figure 15.1 – Types de potentiels.
Soit H le hamiltonien du système. Dans une région donnée à V constant, il
vaut
H = p2
2m + V
(15.1)
L’équation des états stationnaires s’écrit
Hψ = Eψ = −ℏ2
2m
d2ψ
dx2 + V ψ
(15.2)
qui se récrit
d2ψ
dx2 + 2m
ℏ2 (E −V )ψ = 0
(15.3)
où E ne dépend pas de x (V dépend du problème considéré).
On pose







k =
r
2m(E −V )
ℏ2
E > V
k =
r
2m(V −E)
ℏ2
E < V
(15.4)
Les solutions sont alors de la forme
(
ψ(x) = A eikx + B e−ikx
E > V
ψ(x) = A ekx + B e−kx
E < V
(15.5)
45

## Page 50

CHAPITRE 15. EFFET TUNNEL
La première solution correspond à une superposition d’onde plane. La sec-
onde comprend des exponentielles réelles.
15.2
Eﬀet tunnel à travers une barrière
Le potentiel est de la forme
(
V (x) = 0
x < 0, x > a
V (x) = V0
0 ≤x ≤a
(15.6)
On considère un particule qui vient de la gauche, avec E < V0. On aura donc
– x < 0 :
k =
r
2mE
ℏ2
(15.7a)
ψ1 = A1 eikx + B1 e−ikx
(15.7b)
– 0 ≤x ≤a :
κ =
r
2m(V0 −E)
ℏ2
(15.8a)
ψ2 = A2 eκx + B2 e−κx
(15.8b)
– x > a :
k =
r
2mE
ℏ2
(15.9a)
ψ3 = A3 eikx
(15.9b)
car on considère uniquement l’onde qui va de gauche à droite.
On veut calculer le coeﬃcient de transmission
T = |A3|2
|A1|2
qui correspond au rapport de la densité de probabilité transmise sur celle inci-
dente. Pour raccorder les fonctions, on utilise la continuité de ψ et de ψ′.
– x = 0 :
(
A1 + B1 = A2 + B2
ik(A1 −B1) = κ(A2 −B2)
(15.10)
– x = a :
(
A2 eκa + B2 e−κa = A3 eika
κ(A2 eκa −B2 e−κa) = ikA3 eika
(15.11)
(15.11) donne B2 e−κa en fonction de A2 eκa : B2 ∝A2 e2κa. (15.10) donne
A1 en fonction de A2 et B2, et on peut trouver une relation entre A2 et A1 :
A2 = c1A1 + c2A2 e2κa, ce qui donne
A2 = A1
c1
1 −c2 e2κa
(15.12a)
B2 ∝A1
c1
1 −c2 e2κa e2κa
(15.12b)
46

## Page 51

CHAPITRE 15. EFFET TUNNEL
et alors
A2 eika = A1
c1
1 −c2 e2κa eκa + A1
c1c3
1 −c2 e2κa eκa = A1
c1(1 + c3)
1 −c2 e2κa eκa
donc
A3 ̸= 0
(15.13)
Dans la limite κ ≫1, on a
|A3| ∝|A1| e−κa
(15.14)
et
T = |A3|2
|A1|2 e−2κa
(15.15)
Déﬁnition 15.1 (Eﬀet tunnel). La probabilité de passage avec E < V0 est non
nulle et dépend exponentiellement de
κa =
r
2m(V0 −E)
ℏ2
a
(15.16)
Exemple 15.1 (Ordre de grandeur).
On considère un électron dans un microscope à eﬀet tunnel (STM) : la
distance entre la pointe et l’objet est a. Alors
V0 −E ≈8 × 10−19 J s
m ≈10−30 kg
a = 1 nm
alors κa ≈10.
Avec un tel dispositif, il est possible de sonder la surface d’un matériau.
47

## Page 52

CHAPITRE 15. EFFET TUNNEL
48

## Page 53

Chapitre 16
Généraltion à trois
dimensions
On considère une particule à trois degrés de libertés : x, y, z. La fonction
d’onde est alors ψ(x, y, z) et
ψ(x, y, z) = ⟨x, y, z | ψ ⟩
(16.1)
L’opérateur position, noté #»r , est déﬁni par trois opérateurs : ˆx, ˆy, ˆz. L’opéra-
teur #»p est déﬁni lui aussi par trois opérateurs : ˆpx, ˆpy, ˆpz. On a de plus
#»p = ℏ
i ∇= ℏ
i
 ∂
∂x, ∂
∂y , ∂
∂z

(16.2)
L’opérateur énergie cinétique est
#»p 2
2m = p2
x
2m + p2
y
2m + p2
z
2m
L’action de #»p 2/2m sur ψ(x, y, z) est
#»p 2
2mψ = −ℏ2
2m ∇2 ψ
(16.3)
Le hamiltonien est
H =
#»p 2
2m + V (x, y, z) = −ℏ2
2m ∇2 ψ + V (x, y, z)
(16.4)
L’équation de Schrodinger devient alors
iℏ∂
∂tψ(x, y, z, t) = −ℏ2
2m ∇2 ψ(x, y, z, t) + V (x, y, z)ψ(x, y, z, t)
(16.5)
L’équation des états stationnaires est
Hψ = Eψ =⇒−ℏ2
2m ∇2 ψ + (V −E)ψ = 0
(16.6)
49

## Page 54

CHAPITRE 16. GÉNÉRALTION À TROIS DIMENSIONS
L’intégrale simple devient une intégrale triple sur tout l’espace :
Z
R
· · · dx −→
Z
R3 · · · d3r
Les opérateurs de position et d’impulsion commutent respectivement, c’est
à dire que l’on a
[ˆri, ˆrj] = 0
(16.7a)
[ˆpi, ˆpj] = 0
(16.7b)
Les relations de commutation canoniques sont
[ˆx, ˆpx] = [ˆy, ˆpy] = [ˆz, ˆpz] = iℏ
(16.8)
et
[ˆri, ˆpj] = 0
i ̸= j
(16.9)
50

## Page 55

Chapitre 17
Oscillateurs harmoniques
quantiques
17.1
Déﬁnitions
On considère un oscillateur harmonique à une dimension de masse m et
soumis au potentiel
V (x) = 1/2kx2
(17.1)
où k est la consante de rappel.
L’énergie totale est alors
E = p2
2m + 1
2kx2
(17.2)
On déﬁnit la fréquence propre de l’oscillateur par
ω =
r
k
m
(17.3)
L’hamiltonien est donné par
H = ˆp2
2m + 1
2kˆx2
(17.4)
L’objectif est de trouver les états stationnaires grâce à l’équation de Schrödinger
(6.2) :
Hψ(x) = Eψ(x)
c’est à dire
−ℏ2
2m
d2ψ
dx2 + 1
2mx2ψ = Eψ
(17.5)
51

## Page 56

CHAPITRE 17. OSCILLATEURS HARMONIQUES QUANTIQUES
17.2
Niveaux d’énergie
17.2.1
Opérateurs a et a†
On déﬁnit les opérateurs de création et d’annihilation respectivement par
a† =
rmω
2ℏ

x −i p
mω

(17.6a)
a =
rmω
2ℏ

x + i p
mω

(17.6b)
Ces deux opérateurs sont adjoints l’un de l’autre et non hermitiens. De plus,
ils ne sont pas associés à une grandeur physique.
On déﬁnit aussi l’opérateur
ˆN = a†a
(17.7)
appelé nombre.
Calculons le commutateur des opérateurs de création et d’annihilation :

a, a†
= mω
2ℏ
h
x + i p
mω , x −i p
mω
i
= mω
2ℏ
 −i
mω [x, p] +
i
mω [p, x]

= 1
2ℏ(−i(iℏ) + i(−iℏ))
= 1
d’où la relation
aa† = 1 + a†a
(17.8)
On réécrit a†a :
a†a = mω
2ℏ

x + i p
mω
 
x −i p
mω

= mω
2ℏ

x2 +
p2
m2ω2

+ i
2ℏ[x, p]
= 1
ℏω
1
2mω2x2 + p2
2m

−1
2
donc
p2
2m + 1
2mω2x2 = ℏω

a†a + 1
2

ce qui permet d’écrire l’hamiltonien sous la forme
H = ℏω

a†a + 1
2

(17.9)
ou encore
H = ℏω

ˆN + 1
2

(17.10)
52

## Page 57

CHAPITRE 17. OSCILLATEURS HARMONIQUES QUANTIQUES
17.2.2
Valeurs propres des opérateurs de création et d’an-
nihilation
On a

a†a, a

= a† [a, a]
|{z}
=0
+

a†, a

| {z }
=−1
a = −a

a†a, a†
= a† 
a, a†
| {z }
=1
+

a†, a†
| {z }
=0
a = a†
alors
Na = −a + aN
(17.11a)
Na† = a† + a†N
(17.11b)
Soit |φu⟩un état propre de N de valeur propre u. Comme H et N commutent,
ils possèdent une base de vecteurs propres commune. Regardons l’action de N
sur a† |φu⟩:
Na† |φu⟩= (a† + a†N) |φu⟩
= a† |φu⟩+ a†N |φu⟩
(u + 1)a† |φu⟩
a† |φu⟩est donc aussi vecteur propre de N avec (u + 1) comme valeur propre.
De même, on calcule l’action de N sur a |φu⟩:
Na |φu⟩= (−a + aN) |φu⟩
= −a |φu⟩+ aN |φu⟩
(u −1)a† |φu⟩
a† |φu⟩est donc aussi vecteur propre de N avec (u + 1) comme valeur propre.
Cherchons la norme de a |φu⟩: le bra associé est ⟨φu|a†. On a donc
|a |φu⟩|2 = ⟨φu|a†a |φu⟩
= ⟨φu|u |φu⟩
= u ||φu⟩|2 ≥0
donc on déduit
u ≥0
(17.12)
Ainsi les valeurs propres de N sont toujours positives. Si a |φu⟩≥0 alors
(u −1) est valeur propre de N.
À chaque fois que l’on applique a, on diminue le u de 1. Il y aura donc
un u minimum, tel que umin −1 ne soit pas valeur propre de N, c’est à dire
a |φumin⟩= 0. Cela implique umin = 0.
17.2.3
Détermination des niveaux d’énergie
Les valeurs propres de N sont les nombres entiers positifs. Or on avait l’équa-
tion (17.10) :
H = ℏω

ˆN + 1
2

53

## Page 58

CHAPITRE 17. OSCILLATEURS HARMONIQUES QUANTIQUES
Le spectre de l’oscillateur harmonique est donc quantiﬁé : les niveaux d’én-
ergie sont équidistants, séparés de ℏω. On déduit la forme des niveaux d’énergie :
En = ℏω

n + 1
2

(17.13)
où ℏω est le quantum d’énergie.
Le niveau fondamental n’est pas nul et vaut
E0 = ℏω
2
(17.14)
On l’appelle énergie de point zéro.
17.2.4
Interprétations des opérateurs
L’opérateur création augmente l’énergie d’un quantum tandis que l’opérateur
d’annihilation diminue cette énergie d’un quantum, d’où leurs noms.
Remarque : Dans le hamiltonien, a et a† vont toujours par paire : a†a conserve
l’énergie
17.3
États propres du hamiltonien
17.3.1
État fondamental
Les états propres sont notés |n⟩, avec n ∈N.
On a
a |0⟩= 0 =⇒
rmω
2ℏ

x + i p
mω

|0⟩= 0
qui donne l’équation
ˆx |0⟩+
i
mω ˆp |0⟩= 0
(17.15)
Une fonction d’onde ψ0(x) = ⟨x | 0⟩vériﬁe
xψ0(x) +
i
mω
ℏ
i
dψ0
dx (x) = 0
(17.16)
qui admet une unique solution à une constante près. Il n’y a donc qu’un seul état
|0⟩associé à E0, ce qui implique que le niveau fondamental n’est pas dégénéré,
et donc a non plus.
On peut ﬁnalement dire que les états propres de H forment une base inﬁnie
dénombrable de l’état de Hilbert.
17.3.2
Fonctions d’onde
On cherche à normer les vecteurs propres |n⟩:
|a |n⟩|2 = ⟨n|a†a |n⟩
= ⟨n|n |n⟩
= n ⟨n | n⟩= n
54

## Page 59

CHAPITRE 17. OSCILLATEURS HARMONIQUES QUANTIQUES
a |n⟩a pour valeur propre (n −1), donc
a |n⟩= c |n −1⟩
⟨n|a† = c∗⟨n −1|
ce qui donne
⟨n|a†a |n⟩= c∗c ⟨n −1 | n −1⟩= |c|2
donc |c|2 = n. On choisit c = √n, pour obtenir ﬁnalement
a |n⟩= √n |n −1⟩
(17.17)
De même
a† |n⟩= c′ |n + 1⟩
ce qui donnera |c′|2 = n + 1, donc
a† |n⟩=
√
n + 1 |n + 1⟩
(17.18)
On peut déduire
a† |n −1⟩= √n |n⟩
(17.19)
d’où
|n⟩=
1
√na† |n −1⟩=
1
p
n(n −1)
(a†)2 |n −2⟩= · · ·
ce qui donne
|n⟩=
1
√
n!
(a†)n |0⟩
(17.20)
L’équation pour l’état fondamental se résout en
ψ0(x) = A exp

−mω
2ℏx2
(17.21)
qui est une gaussienne.
On détermine A par normalisation de ψ0 :
Z ∞
−∞
|A|2 exp

−mω
2ℏx2
dx = |A|2
r
ℏ
mω
√π = 1
d’où
A =
mω
πℏ
 1
4
(17.22)
et la solution devient
ψ0(x) =
mω
πℏ
 1
4 exp

−mω
2ℏx2
(17.23)
En utilisant la relation (17.18), on obtient
ψ1(x) =
mω
πℏ
 1
4
r
2mω
ℏ
x exp

−mω
2ℏx2
(17.24)
Si n est impair, la fonction d’onde est antisymétrique, sinon, elle est symétrique.
55

## Page 60

CHAPITRE 17. OSCILLATEURS HARMONIQUES QUANTIQUES
17.3.3
Action de ˆx et ˆp
ˆx et ˆp peuvent s’exprimer en fonction de a et a† :
ˆx =
r
ℏ
2mω (a + a†)
(17.25a)
ˆp =
r
ℏmω
2
i(a† −a)
(17.25b)
et alors
ˆx |n⟩=
r
ℏ
2mω (√n |n −1⟩+
√
n + 1 |n + 1⟩)
(17.26a)
ˆp |n⟩=
r
ℏmω
2
i(
√
n + 1 |n + 1⟩−√n |n −1⟩)
(17.26b)
On dit que x et p réalisent un couplage des diﬀérents états |n⟩. Sous forme
matricielle, on peut écrire
ˆx =
r
ℏ
2mω








0
1
0
0
1
0
√
2
0
· · ·
0
√
2
0
√
3
0
0
√
3
...
...








(17.27a)
ˆp =
r
ℏmω
2








0
−i
0
0
i
0
−i
√
2
0
· · ·
0
i
√
2
0
−i
√
3
0
0
i
√
3
...
...








(17.27b)
17.3.4
Valeurs moyennes et ﬂuctuations
Dans un état |n⟩on a
⟨n|x |n⟩= 0
(17.28a)
⟨n|p |n⟩= 0
(17.28b)
Pour calculer les ﬂuctuations, cherchons x2 :
x2 =
ℏ
2mω (a2 + aa† + a†a + (a†)2)
=
ℏ
2mω (a2 + (a†)2 + 2a†a + 1)
donc
⟨n|x2 |n⟩=
ℏ
2mω
 ⟨n|a2 |n⟩+ ⟨n|(a†)2 |n⟩+ 2⟨n|a†a |n⟩+ ⟨n | n⟩

=
ℏ
2mω (2n + 1)
56

## Page 61

CHAPITRE 17. OSCILLATEURS HARMONIQUES QUANTIQUES
et donc
∆x =
s
ℏ
mω

n + 1
2

(17.29)
De même, on a
∆p =
s
mℏω

n + 1
2

(17.30)
Finalement on a
∆x∆p = ℏ

n + 1
2

≥ℏ
2
(17.31)
L’état fondamental sature l’inégalité de Heisenberg (5.6) :
∆x∆p = ℏ
2
Les valeurs moyennes des énergies cinétiques et potentielles sont :
⟨n|Ec |n⟩= ⟨n| p2
2m |n⟩= ℏω
2

n + 1
2

⟨n|Ep |n⟩= ⟨n|1
2mω2x2 |n⟩= ℏω
2

n + 1
2

c’est à dire
⟨n|Ec |n⟩= En
2
(17.32a)
⟨n|Ep |n⟩= En
2
(17.32b)
17.4
Théorème d’Ehrenfest
17.4.1
Énoncé
Soit un opérateur A indépendant du temps. On regarde la valeur moyenne
en fonction du temps de A à l’état |ψ⟩:
⟨A⟩t = ⟨ψ(t)|A |ψ(t)⟩
(17.33)
On regarde sa dérivée par rapport au temps :
d
dt ⟨A⟩t = d
dt (⟨ψ(t)|) A |ψ(t)⟩+ ⟨ψ(t)|A d
dt (|ψ(t)⟩)
On fait apparaitre l’équation de Schrödinger et sa conjuguée :
iℏdψ
dt = Hψ
−iℏdψ
dt = ψH
57

## Page 62

CHAPITRE 17. OSCILLATEURS HARMONIQUES QUANTIQUES
ce qui donne
d
dt ⟨A⟩t = −1
iℏ⟨ψ|HA |ψ⟩+ 1
iℏ⟨ψ|AH |ψ⟩
= 1
iℏ⟨ψ|AH −HA |ψ⟩
= 1
iℏ⟨ψ| [A, H] |ψ⟩
ce qui donne l’équation
d
dt ⟨A⟩t = 1
iℏ⟨[A, H]⟩t
(17.34)
17.4.2
Application à l’oscillateur harmonique
On a
[x, H] =
r
ℏ
2mω
 [a, N] +

a†, N

= ℏ
r
ℏ
2mω (a −a†)
et puisque
a −a† = i
r
2
ℏmω p
on a
[x, H] = iℏ
mp
(17.35)
d’où
d
dt ⟨x⟩= ⟨p⟩
m
(17.36)
Le théorème d’Ehrenfest représente donc des valeurs moyennes qui obéissent
aux équations classiques.
De même on a
[p, H] =
r
ℏmω
2
ℏω
i
 [a, N] −

a†, N

=
r
ℏmω
2
ℏω
i (a + a†)
=
r
ℏmω
2
ℏω
i
r
2mω
ℏ
x
= ℏmω2
i
x
donc
d
dt ⟨p⟩= 1
iℏ
ℏmω2
i
⟨x⟩
or
⟨p⟩= m d
dt ⟨x⟩
58

## Page 63

CHAPITRE 17. OSCILLATEURS HARMONIQUES QUANTIQUES
donc on obtient
d2
dt2 ⟨x⟩+ ω2 ⟨x⟩= 0
(17.37)
qui est l’équation classique de l’oscillateur.
Les solutions sont de la forme
⟨x⟩= A cos ωt + B sin ωt
(17.38)
où
A = ⟨x⟩(t = 0)
(17.39a)
ωB = 1
m ⟨p⟩(t = 0)
(17.39b)
(17.39c)
Si |ψ⟩est un état stationnaire, alors les moyennes sont nulles et il n’y a
aucun oscillation temporelle.
17.5
Importance de l’oscillateur harmonique
L’oscillateur est un modèle qui permet de représenter de nombreux phénomènes.
17.5.1
Électron dans un champ magnétique
D’un point de vue classique, on utilise la force de Lorentz #»
F = q#»v × #»
B. En
quantique, on fait intervenir le potentiel vecteur #»A et on trouve que l’équation
des états stationnaires est identique à celle d’un oscillateur. On obtient alors les
niveaux d’énergie qui sont appelés niveaux de Landau.
On déﬁnit la fréquence cyclotron par
ωc = eB
m
(17.40)
qui est à l’origine de l’eﬀet Hall quantique.
17.5.2
Description quantique d’un cristal
On considère le réseau cristallin d’un solide : il s’agiy d’un ensemble d’olscil-
lateurs couplés. On trouve des modes de vibrations indépendants, qui sont ap-
pelés modes normaux. À partir de ça, on déﬁnit le phono, qui est le quantum
d’énergie des modes normaux de vibration. Ce sont des excitations du système,
traitées comme des particules.
17.5.3
Objets dans des potentiels harmoniques
Par exemple, les ions piégés ou les électrons conﬁnés dans des puits quan-
tiques, les oscillateurs LC quantique, les circuits supraconducteurs, les bits quan-
tiques. . .
59

## Page 64

CHAPITRE 17. OSCILLATEURS HARMONIQUES QUANTIQUES
17.5.4
Modèle de la dissipation d’énergie
La création d’un quantum ℏω symbolise l’absorbtion d’énergie. Un mod-
èle théorique a été développé pour décrire l’absorbtion et l’émission d’énergie
irréversible : pour ce faire, on considère un ensemble inﬁni d’oscillateurs har-
moniques : il s’agit du modèle du bain d’oscillateurs.
60

## Page 65

Chapitre 18
Système à deux niveaux
18.1
Description
18.1.1
Problématique
On veut étudier l’évolution limitée dans la région à deux états. Un système
exact est le spin de l’électron, sinon il faudra toujours procéder à des approxi-
mations.
Il faut réduire la dimension de l’espace de Hilbert pour obtenir un espace de
dimension 2.
18.1.2
Déﬁnitions
On se restreint à une base de Hilbert de dimension 2, notée (|0⟩, |1⟩). L’état
le plus général sera une combinaison linéaire des deux vecteurs de base :
|ψ⟩= α |0⟩+ β |1⟩
α, β ∈C
(18.1)
et si |ψ⟩est normé, on aura
|α|2 + |β|2 = 1
(18.2)
On écrit
|α| = cos θ
2
(18.3a)
|β| = sin θ
2
(18.3b)
θ est donc l’angle déﬁni par
tan θ
2 =

β
α

0 ≤θ ≤π
(18.4)
On a donc
α = cos θ
2 eiφα
(18.5a)
β = sin θ
2 eiφβ
(18.5b)
61

## Page 66

CHAPITRE 18. SYSTÈME À DEUX NIVEAUX
On pose
φ = φβ −φα
(18.6)
et donc
|ψ⟩= eiφα

cos θ
2 |0⟩+ sin θ
2 eiφ |1⟩

que l’on peut simpliﬁer en
|ψ⟩= cos θ
2 |0⟩+ sin θ
2 eiφ |1⟩
(18.7)
18.1.3
Sphère de Bloch
L’état |ψ⟩est déterminé par (θ, φ), avec 0 ≤θ ≤π et 0 ≤φ ≤2π. Il est donc
possible de représenter l’état |ψ⟩sur la sphère de rayon unité par un point. On
appelle cette sphère la sphère de Bloch. Le pôle nord est l’état |0⟩et le pôle sud
l’état |1⟩.
On a les relations
|ψ⟩(π/2, 0) =
1
√
2(|0⟩+ |1⟩)
(18.8a)
|ψ⟩(π/2, π/2) =
1
√
2(|0⟩+ i |1⟩)
(18.8b)
18.2
Hamiltonien d’un système à deux niveaux
18.2.1
Forme générale
L’hamiltonien est représenté par une matrice hermitique :
H =
H11
H12
H21
H22

(18.9)
avec H21 = H∗
12. On écrit H sous la forme
H = H0 + W
(18.10)
où H0 est un hamiltonien dont |0⟩et |1⟩sont les états propres avec
H0 |0⟩= E0 |0⟩
H0 |1⟩= E1 |1⟩
On dit que H0 est le hamiltonien initial (ou non perturbé) et
H0 =
E0
0
0
E1

(18.11)
W est plus complexe et décrit des phénomènes négligés dans H0, et qui sont
habituellement négligés (devant E0 et E1) lorsque l’on fait des développements
au premier ordre.
62

## Page 67

CHAPITRE 18. SYSTÈME À DEUX NIVEAUX
Exemple 18.1.
W peut représenter le champ magnétique résiduel pour un spin 1/2, avec
W =
 0
W
W ∗
0

où W est le couplage entre |0⟩et |1⟩. On a W = ⟨1|H |0⟩, et
H =
 E0
W
W ∗
E1

18.2.2
Niveaux d’énergie des états stationnaires
|0⟩et |1⟩ne sont plus des états propres de H. La nouvelle équation aux
valeurs propres est :
det(H −λI) = 0
=

E0 −λ
W
W ∗
E1 −λ

= (E0 −λ)(E1 −λ) −|W|2
=⇒λ2 −(E0 + E1)λ + E0E1|W|2 = 0
d’où
λ = (E0 + E1) ±
p
(E0 −E1)2 + 4|W|2
2
(18.12)
et donc
E+ = E0 + E1
2
+ 1
2
p
(E0 −E1)2 + 4|W|2
(18.13a)
E−= E0 + E1
2
−1
2
p
(E0 −E1)2 + 4|W|2
(18.13b)
On obtient de nouveaux états stationnaires |ψ+⟩et |ψ−⟩. On peut écrire
|ψ+⟩= cos θ
2 |0⟩+ sin θ
2 eiφ |1⟩
(18.14a)
|ψ−⟩= −sin θ
2 |0⟩+ cos θ
2 eiφ |1⟩
(18.14b)
On a
⟨ψ−| ψ+ ⟩= 0
(18.15)
donc les deux états sont orthogonaux et seront symétriques dans la sphère de
Bloch.
De plus on a les relations
tan θ =
2|W|
E0 −E1
(18.16)
et
W = |W| eiφ
(18.17)
Il s’agit alors de faire un changement de base (|0⟩, |1⟩) →(|ψ+⟩, |ψ−⟩).
63

## Page 68

CHAPITRE 18. SYSTÈME À DEUX NIVEAUX
18.2.3
Anticroisement de niveaux
Quel est l’eﬀet de W si on varie E0 et E1 ? On considère que W est constant
(ﬁxé par le matériau étudié). E0 −E1 est variable, réglable extérieurement (ex. :
champ magnétique, tension. . .). On pose δ = E0 −E1, et on regarde ce qui se
passe lorsque δ varie autour de δ = 0 (point de dégénérescence).
On déﬁnit l’énergie moyenne par
Em = E0 + E1
2
(18.18)
On a alors
E+ = Em + 1
2
p
δ2 + 4|W|2
(18.19a)
E−= Em −1
2
p
δ2 + 4|W|2
(18.19b)
On observe bien un anticroisement de niveaux (donc une levée de dégénres-
cence pour E1 = E0), quand il y a le couplage W (ﬁgure 18.1).
Figure 18.1 – Anticroisement de niveaux.
Pour δ = 0, on a E+ = Em+|W| et E−= Em−|W|. L’énergie non perturbée
est une signature du comportement quantique du système.
On a tan θ →∞si θ →π/2 et on déduit
|ψ+⟩=
1
√
2 |0⟩+ 1
√
2 eiφ |1⟩
|ψ−⟩= −1
√
2 |0⟩+ 1
√
2 eiφ |1⟩
Si W est réel on a
|ψ+⟩=
1
√
2(|0⟩+ |1⟩)
|ψ−⟩=
1
√
2(|0⟩−|1⟩)
64

## Page 69

Chapitre 19
Spin 1/2 en champ
magnétique
– Moment magnétique : #»µ.
– Moment cinétique de spin #»S.
Il sont reliés par
#»µ = γ #»S
(19.1)
Pour l’électron on a
γ = −e
me
(19.2)
Le spin 1/2 est un espace de Hilbert de dimension 2. Les Si (i = x, y, z) sont
des opérateurs.
L’énergie du moment magnétique dans un champ magnétique #»
B est
E = −#»µ · #»
B
(19.3)
L’hamiltonien d’un spin 1/2 en champ magnétique est donc
H = −#»µ · #»
B = −γ(SxBx + SyBy + SzBz)
(19.4)
que l’on récrit sous forme matricielle :
H = −γ ℏ
2

Bz
Bx −iBy
Bx + iBy
Bz

(19.5)
Nous travaillerons en coordonnées sphériques. Le champ magnétique #»
B s’-
exprime alors sous la forme





Bx = B sin θ cos φ
By = B sin θ sin φ
Bz = B cos θ
(19.6)
ce qui permet d’écrire H :
H = −γℏB
2
 cos θ
e−iφ sin θ
eiφ sin θ
−cos θ

(19.7)
On pose
ω0 = −γB
(19.8)
Les valeurs propres de H sont ±ℏω0/2.
65

## Page 70

CHAPITRE 19. SPIN 1/2 EN CHAMP MAGNÉTIQUE
66

## Page 71

Chapitre 20
Évolution libre
La dépendance temporelle d’un état stationnaire |ψn⟩s’écrit
|ψn⟩(0) −→e−iEnt/ℏ|ψn⟩
dans la suite nous prendrons l’exemple du spin 1/2 dans un champ magné-
tique vertical, c’est à dire tel que #»
B = (0, 0, B0). O na donc
H = −γB0Sz = ℏω0
2
1
0
0
−1

E± = ±ℏω0
2
Il y a deux états stationnaires
e−iE0t/ℏ|+⟩= e−iω0t/2 |+⟩
e−iE0t/ℏ|−⟩= eiω0t/2 |−⟩
Prenons un état quelconque à t = 0 :
|ψ(t = 0)⟩= α |+⟩+ β |−⟩
et
|ψ(t)⟩= α e−iω0t/2 |+⟩+ β eiω0t/2 |−⟩
On dit que l’état initial est
|ψ(t = 0)⟩=
1
√
2 |+⟩+ 1
√
2 |−⟩
Soit P+(t) la probabilité de trouver le système dans l’état
1
√
2(|+⟩+ |−⟩)
en fonction du temps :
P+(t) =

1
√
2(|+⟩+ |−⟩) |ψ(t)⟩

2
=
cos ω0t
2

2
67

## Page 72

CHAPITRE 20. ÉVOLUTION LIBRE
c’est à dire
P(t) = cos2 ω0t
2
(20.1)
Figure 20.1 – Probabilité de P+(t).
On peut calculer la probabilité P−(t) de trouver le système dans l’état
1
√
2(|+⟩−|−⟩)
grâce à
P−(t) = 1 −P+(t)
(20.2)
Sur la sphère de Bloch, cela correspond à une rotation à vitesse angulaire
constante.
68

## Page 73

Chapitre 21
Phénomène de résonance
Il s’agit d’un phénomène d’oscillations quantiques forcées.
On a
#»
B = #»
B0 + #»
B1(t)
= B0ˆz + B1 cos ωt ˆex + B1 sin ωt ˆey
L’hamiltonien dépend donc du temps :
H = −γ #»S #»
B = −γB0Sz −γB1Sx cos ωt −γB1Sy sin ωt
(21.1)
On pose
ω0 = −γB0
(21.2a)
ω1 = −γB1
(21.2b)
donc la matrice de l’hamiltonien est
H = ℏ
2

ω0
ω1 e−iωt
ω1 eiωt
−ω0

(21.3)
On procède au changement de variable
(
b+(t) = eiωt/2a+(t)
b−(t) = e−iωt/2a−(t)
(21.4)
aﬁn d’éliminer la dépendance au temps (par contre l’espace de Hilbert dépend
lui du temps).
On aura donc
 ˜ψ(t)

= b+(t) |+⟩+ b−(t) |−⟩
(21.5)
et l’équation de Schrödinger est alors
iℏd
dt
b+
b−

= ℏ
2
ω0 −ω
ω1
ω1
ω −ω0
 b+
b−

(21.6)
 ˜ψ(t)

évolue dans champ ﬁxe, donc l’hamiltonien ne dépend plus du temps.
69

## Page 74

CHAPITRE 21. PHÉNOMÈNE DE RÉSONANCE
Il faut trouver les expressions de b+ et b−, pour ensuite revenir à a+ et a−.
On trouve l’équation diﬀérentielle
¨b± + Ω
4 b± = 0
(21.7)
en posant
Ω=
q
(ω −ω0)2 + ω2
1
(21.8)
La solution est donc
b±(t) = A± cos Ω
2 t + B± sin Ω
2 t
(21.9)
On prend |ψ(0)⟩= |+⟩et donc
a+(0) = 1
a−(0) = 0
b+(0) = 1
b−(0) = 0
On a
db−
dt (t = 0) = ω1
2i
donc
b−(t) = −iω1
Ωsin Ω
2 t
(21.10)
et de la même manière on trouve
b+(t) = cos Ω
2 t + iω −ω0
Ω
sin Ω
2 t
(21.11)
On appelle P−(t) la probabilité de trouver le système dans l’état |−⟩à l’in-
stant t, alors
P−(t) = |⟨−| ψ(t)⟩|2
= |⟨−|(a+ |+⟩+ a−|−⟩)|2
= |a−(t)|2 = |b−(t)|2
c’est à dire
P−(t) =
ω2
1
(ω −ω0)2 + ω2
1
sin2 Ω
2 t
(21.12)
Il s’agit de la formule de Rabi.
70

## Page 75

Chapitre 22
Particules identiques en
mécanique quantique
22.1
Indiscernabilité
22.1.1
Classique et quantique
– Objet classique : la position est forcément déﬁnie, donc deux particules
ne peuvent être au même endroit au même moment et elles sont toujours
discernables.
– Objet quanquite : la position n’est pas forcément déﬁnie, donc la notion
de trajectoire n’a pas de sens. Il faut utiliser l’état |ψ⟩.
La question qui se pose est de savoir si deux particules peuvent se retrouver
dans le même état |ψ⟩. Pour répondre à cette question, nous travaillerons avec
des particules identiques, c’est à dire des particules dont tous les propriétés
intrinsèques (masse, spin, charge. . .) sont les mêmes.
Il est impossible de distinguer deux particules en mécanique quantique,
puisque l’on ne peut pas représenter (ni même connaitre) leurs trajectoires :
deux particules quantiques sont donc réellement indiscernables.
22.1.2
Problème d’indétermination
Prenons l’exemple de deux particules identiques dans un potentiel harmonique.
L’hamiltonien s’écrit :
H = p2
1
2m + 1
2mω2x2
1 + p2
2
2m + 1
2mω2x2
2
(22.1)
L’espace de Hilbert est formé par le produit tensoriel des espaces à une
particule et la fonction d’onde est
ψ(x1, x2) = (⟨x1|⟨x2|) |ψ⟩
(22.2)
La base est constituée des produits des fonctions à une particule φ0(x), φ1(x), . . ..
L’état fondamental, où les deux particules sont dans l’état |0⟩est
ψ(x1, x2) = φ0(x1)φ0(x2)
(22.3)
71

## Page 76

CHAPITRE 22. PARTICULES IDENTIQUES EN MÉCANIQUE QUANTIQUE
Un état excité correspond à l’état où seule une particule est dans l’état
fondamental et où l’autre est dans l’état |1⟩correspond par exemple à
ψ(x1, x2) = φ0(x1)φ1(x2)
ψ(x1, x2) = φ1(x1)φ0(x2)
ψ(x1, x2) = αφ0(x1)φ1(x2) + βφ1(x1)φ0(x2)
Mais un problème se pose : une situation physique est déﬁnie par un ensemble
de valeurs propres complet, mais il y a plusieurs états possibles.
Si
ψ = α |0⟩1 |1⟩2 + β |1⟩1 |0⟩2
on peut montrer que
⟨ψ|x1x2 |ψ⟩=
ℏ
mω ℜ(a∗β)
donc pour des valeurs diﬀérentes de α et β on a pas le même résultat.
La mécanique quantique choisit α = β ou α = −β.
22.2
Échange et symétrie pour deux particules
22.2.1
Opérateur d’échange
La base associée à la particule 1 est {|k⟩} et celle associée à la particule 2
est {|n⟩}. La base de l’espace des deux particules est donc |k⟩|n⟩et
|ψ⟩=
X
k,n
ck,n |k⟩1 |n⟩2
(22.4)
Déﬁnition 22.1 (Opérateur d’échange). On déﬁnit l’opérateur d’échange (ou
de permutation) P12 par
P12 |k⟩1 |n⟩2 = |n⟩1 |k⟩2
(22.5)
Proposition 22.1. On a la propriété suivante :
P 2
12 = id
(22.6)
P12 agit sur tous les degrés de libertés.
Exemple 22.1.
Deux particules de spin 1/2 possèdent quatre degrés de libertés. |k⟩contient
les indices pour repérer la fonction d’onde,c’est à dire ψ(x, y, z) et le spin. Par
exemple
eikxx eikyy eikzz |+⟩= |kx, ky, kz, +⟩= |k⟩
pour une fonction de la forme ψ(x, y, z) |σ⟩.
Si un état à deux particules (spin) s’écrit
|ψ⟩= ψa(x1, y1, z1)ψb(x2, y2, z2) |σ⟩1 |σ′⟩2
alors
P12 |ψ⟩= ψb(x1, y1, z1)ψa(x2, y2, z2) |σ′⟩1 |σ⟩2
72

## Page 77

CHAPITRE 22. PARTICULES IDENTIQUES EN MÉCANIQUE QUANTIQUE
22.2.2
Symétrie des états à deux particuels
L’indiscernabilité quantique a pour conséquence que |ψ⟩et P12 |ψ⟩représente
le même état, à un facteur de phase près :
P12 |ψ⟩= eiφ |ψ⟩
(22.7)
et alors
P 2
12 |ψ⟩= e2iφ |ψ⟩= |ψ⟩
(22.8)
donc
e2iφ = 1
et
eiφ = ±1
(22.9)
c’est à dire
P12 |ψ⟩= ± |ψ⟩
(22.10)
– Si P12 |ψ⟩= |ψ⟩, alors |ψ⟩est symétrique, c’est à dire que
ck,n = cn,k
(22.11)
– Si P12 |ψ⟩= −|ψ⟩, alors |ψ⟩est antisymétrique, c’est à dire que
ck,n = −cn,k
(22.12)
On pourra donc écrire
|ψs⟩=
X
k,n
ck,n

|k⟩1 |n⟩2 + |n⟩1 |k⟩2

|ψas⟩=
X
k,n
ck,n

|k⟩1 |n⟩2 −|n⟩1 |k⟩2

Exemple 22.2 (Potentiel harmonique).
Pour un état excité on aura
ψs(x1, x2) =
1
√
2

φ0(x1)φ1(x2) + φ1(x1)φ0(x2)

ψas(x1, x2) =
1
√
2

φ0(x1)φ1(x2) −φ1(x1)φ0(x2)

22.3
Principe de Pauli
22.3.1
Fermions et bosons
Les particules quantiques se classent en deux catégories :
– les bosons : l’état de deux particules identiques est symétrique ;
– les fermions : l’état de deux particules identiques est antisymétrique.
Toutes les particules de spin entier sont des bosons (ex. : photon, helium
4. . .), tandis que celles de spin demi-entier sont des ferminons (ex. : électron,
proton. . .).
Le principe de Pauli va donc déﬁnir l’espace des états d’un système de deux
particules qui est un sous-espace de l’espace du produit tensoriel.
73

## Page 78

CHAPITRE 22. PARTICULES IDENTIQUES EN MÉCANIQUE QUANTIQUE
22.3.2
Principe d’exclusion
Postulat 22.1 (Principe de Pauli). Deux fermions indépendants ne peuvent
pas être dans le même état quantique.
22.3.3
N particules identiques
Pij permute les particules i et j. Si les N particules sont des bosons (resp.
fermions), |ψ⟩est totalement symétrique (resp. antisymétrique).
22.3.4
Conséquences du principe de Pauli
a)
Deux spins 1/2
Soient deux particules de spin #»S 1 et #»S 2. En considérant uniquement le degré
de liberté dû au spin, on a deux bases : {|+⟩1 , |−⟩1} et {|+⟩2 , |−⟩2}. La base
du système est alors {|+⟩1 |+⟩2 , |−⟩1 |+⟩2 , |+⟩1 |−⟩2 , |−⟩1 |−⟩2}.
Un autre choix de base possible est la base formée des deux ensembles
symétrique
χ+
T

,
χ−
T

,
χ0
T
	
(états triplets) et antisymétrique {|χS⟩} (état
singulet), avec
χ+
T

= |+⟩1 |+⟩2
(22.13a)
χ−
T

= |−⟩1 |−⟩2
(22.13b)
χ0
T

=
1
√
2

|+⟩1 |−⟩2 + |−⟩1 |+⟩2

(22.13c)
|χS⟩=
1
√
2

|+⟩1 |−⟩2 −|−⟩1 |+⟩2

(22.13d)
On déﬁnit le spin total par
#»S = #»S 1 + #»S 2 = #»S 1 ⊗id2 + id1 ⊗#»S 2
(22.14)
Les états triplets sont des états propres de #»S 2, de valeur propre 2ℏ2 et de Sz,
de valeurs propres ±ℏ, 0. L’état singulet est état propre de #»S 2 et Sz, de valeur
propre 0 dans les deux cas.
On a aussi la relation
#»S 1 · #»S 2 = 1
2(#»S 2 −#»S 2
1 −#»S 2
2)
(22.15)
et les états triplets et singulets sont états propres de #»S 1 · #»S 2. Par exemple :
#»S 1 · #»S 2 |χT ⟩= 1
2(#»S 2 −#»S 2
1 −#»S 2
2) |χT ⟩
= ℏ2
2

2 −3
4 −3
4

|χT ⟩
= ℏ2
4 |χT ⟩
ou encore
#»S 1 · #»S 2 |χS⟩= ℏ2
2

0 −3
4 −3
4

|χS⟩
= −3ℏ2
4 |χS⟩
74

## Page 79

CHAPITRE 22. PARTICULES IDENTIQUES EN MÉCANIQUE QUANTIQUE
22.3.5
Interaction d’échange
On considère deux électrons. La fonction d’onde possède une partie spatiale
et une partie liée au spin. L’hamiltonien s’écrit
H = H1 + H2 + V (#»r 1, #»r 2)
(22.16)
La fonction d’onde du système est obtenue par produit de fonctions d’ondes
à une particule, et elle doit être antisymétrique :
ψS =
1
√
2

φa(#»r 1)φb(#»r 2) + φb(#»r 1)φa(#»r 2)

|
{z
}
sym.
|χS⟩
|{z}
antisym.
ψT =
1
√
2

φa(#»r 1)φb(#»r 2) −φb(#»r 1)φa(#»r 2)

|
{z
}
antisym.
|χT ⟩
|{z}
sym.
Les deux facteurs ne peuvent être simultanément antisymétriques sinon on ob-
tiendrait une fonction symétrique.
Soit ES l’énergie de ψS et ET celle de ψT , alors
ES −ET = 2
Z
φa(#»r 1)∗φb(#»r 2)∗Hφb(#»r 1)φa(#»r 2) dr1dr2
que l’on note
ES −ET = 2J
(22.17)
et que l’on appelle intégrale d’échange.
Cette diﬀérence entre le singulet et le triplet peut être écrite avec #»S 1
#»S 2, en
notant le hamiltonien eﬀectif
Heff = 1
4(ES + 3ET ) −(ES −ET )#»S 1
#»S 2
(22.18)
Alors, l’interaction eﬀective de type magnétique s’écrit
Hint = −2J #»S 1
#»S 2
(22.19)
J > 0 est dû à l’interaction coulombienne.
En conclusion, on peut dire que l’interaction d’échange est responsable du
magnétime de la matière et qu’elle est causée par le principe d’exclusion de
Pauli et l’interaction coulombienne.
75

## Page 80

CHAPITRE 22. PARTICULES IDENTIQUES EN MÉCANIQUE QUANTIQUE
76

## Page 81

Chapitre 23
États intriqués
Les états intriqués sont des états à deux particules (qui ne sont pas forcément
identiques). L’intrication correspond à la non localité de la mécanique quantique.
23.1
Système de deux spins 1/2
Soient deux espaces de Hilbert E1 (base (|+⟩1 , |−⟩1)) et E2 (base (|+⟩2 , |−⟩2)).
L’espace du système E est E = E1 ⊗E2 (dimension 4). Szi est l’opérateur de
la composante selon z du spin i :
Szi |+⟩i = ℏ
2 |+⟩i
Szi |−⟩i = −ℏ
2 |−⟩i
Dans E1 :
|+⟩1 =

1
0

|−⟩1 =

0
1

Sz1 = ℏ
2
1
0
0
−1

La base de E est formée par les couples obtenus avec les bases de E1 et de
E2
|+⟩1 ⊗|+⟩2
|+⟩1 ⊗|−⟩2
|−⟩1 ⊗|+⟩2
|−⟩1 ⊗|−⟩2
Remarque : On emploie les notations simpliﬁées :
– |+, +⟩
– |+⟩|+⟩
Soient deux kets |ψ1⟩de E1 et |ψ2⟩de E2, alors
|ψ⟩= |ψ1⟩⊗|ψ2⟩
= |ψ1⟩|ψ2⟩
77

## Page 82

CHAPITRE 23. ÉTATS INTRIQUÉS
Dans la base de E1, |ψ1⟩= λ1 |+⟩1 + µ1 |−⟩1 et dans la base de E2, |ψ2⟩=
λ2 |+⟩2 + µ2 |−⟩2. Ainsi
|ψ1⟩|ψ2⟩=

λ1 |+⟩1 + µ1 |−⟩1

|ψ2⟩= λ2 |+⟩2 + µ2 |−⟩2

= λ1λ2 |+⟩1 |+⟩2 + λ1µ2 |+⟩1 |−⟩2 + µ1λ2 |−⟩1 |+⟩2 + µ1µ2 |−⟩1 |−⟩2
Il s’agit de la formulation générale d’un produit |ψ1⟩|ψ2⟩.
Si on a un état quelconque de E :
|ψ⟩= α |+, +⟩+ β |+, −⟩+ γ |−, +⟩+ δ |−, −⟩
(23.1)
Pour pouvroir écrire |ψ⟩comme produit de deux états de 1 et de 2, i.e
|ψ⟩= |ψ1⟩|ψ2⟩, on a la condition nécessaire et suﬃsante
αδ = βγ
(23.2)
23.1.1
Produit de deux opérateurs
On déﬁnit S1z ⊗I2 dont l’action sur |ψ⟩1 |φ⟩2 est
S1z ⊗id2 |ψ⟩1 |φ⟩2 = S1z |ψ⟩1 ⊗id2 |φ⟩2
= S1z |ψ⟩1 ⊗|φ⟩2
Exemple 23.1.
S1z ⊗id2 |+⟩|−⟩= S1z |+⟩1 ⊗id2 |−⟩2
= ℏ
2 |+⟩1 |−⟩2
Dans l’espace produit E on écrit S1z au lieu de S1z ⊗id2 et S2z au lieu de
id1 ⊗S2z.
Exemple 23.2.
S2z |+⟩|−⟩= id1 |+⟩1 ⊗S2z |−⟩2
= −ℏ
2 |+⟩|−⟩
23.2
États intriqués
Déﬁnition 23.1 (État intriqué). Un état qui ne peut pas s’écrire comme le
produit tensoriel de deux états de spin individuels est dit intriqué.
Exemple 23.3.
1
√
2(|+, −⟩+ |−, +⟩)
appartient à E.
78

## Page 83

CHAPITRE 23. ÉTATS INTRIQUÉS
Il n’existe aucun |ψ1⟩et |ψ2⟩tels que
1
√
2(|+, −⟩+ |−, +⟩) = |ψ1⟩|ψ2⟩
Si on prend un état quelconque (23.1), ici on a
α = δ = 0
β = γ =
1
√
2
et αδ ̸= βγ.
Les conséquences sur les mesures eﬀectuées sur un état |ψ⟩intriqué sont
qu’on ne peut plus considérer l’état de la particule 1 et celui de la particule 2
séparément :
|φ⟩=
1
√
2(|+, −⟩+ |−, +⟩)
– |+, −⟩: spin 1 ↑et spin 2 ↓
– |−, +⟩: spin 1 ↓et spin 2 ↑
Une mesure de Sz sur une des deux particules donne une probabilité 1/2 de
trouver ℏ/2 ou −ℏ/2. La mesure d’un spin 1 de ℏ/2 entraine la mesure d’un
spin 2 de −ℏ/2, et inversement.
S1z |φ⟩=
1
√
2S1z |+, −⟩+ 1
√
2S1z |−, +⟩
=
1
√
2
ℏ
2 |+, −⟩+ 1
√
2
−ℏ
2 |−, +⟩
= ℏ
2
1
√
2(|+, −⟩−|−, +⟩)
|φ⟩n’est pas un état propre de S1z.
S2z |φ⟩=
1
√
2S2z |+, −⟩+ 1
√
2S2z |−, +⟩
= ℏ
2
1
√
2(−|+, −⟩+ |−, +⟩)
|φ⟩n’est pas un état propre de S2z.
S1zS2z |φ⟩=
1
√
2S1zS2z |+, −⟩+ 1
√
2S1zS2z |−, +⟩
=
1
√
2
ℏ
2−ℏ2 |+, −⟩+ 1
√
2
−ℏ
2
ℏ
2 |−, +⟩
= −ℏ2
4
1
√
2(|+, −⟩+ |−, +⟩)
Soit |φ⟩un état propre de S1zS2z de valeur propre −ℏ2/4.
Il est impossible d’obtenir ℏ/2 ou −ℏ/2 pour les 2 spins. Les seules possibil-
ités sont les valeurs opposées.
79

## Page 84

CHAPITRE 23. ÉTATS INTRIQUÉS
On parle de corrélation entre les résultats de la mesure sur le spin 1 et le
spin 2.
Pour un spin 1/2 unique, la mesure de Sz donne ±ℏ/2 avec une probabilité
de 1.
Dans un Stern et Gerlarch orienté selon z, deux faisceux sortent, mais |χ⟩=
|+⟩x est un état propre de Sx de valeur propre ℏ/2. Si le Stern et Gerlarch est
orienté selon x, un seul faisceur sort. Ainsi, pour un état de spin 1/2 unique, il
existe toujours une direction qui donne ℏ/2 avec une probabilité de 1.
On écrit l’état intriqué en fonction de |+⟩1x , |−⟩1x , |+⟩2x , |−⟩2x :
|+⟩1 =
1
√
2

|+⟩1x + |−⟩1x

|−⟩1 =
1
√
2

|+⟩1x −|−⟩1x

|+⟩2 =
1
√
2

|+⟩2x + |−⟩2x

|−⟩2 =
1
√
2

|+⟩2x −|−⟩2x

et alors
|+⟩1 |−⟩2 = 1
2

|+⟩1x + |−⟩1x

|+⟩2x −|−⟩2x

|−⟩1 |+⟩2 = 1
2
1
√
2

|+⟩1x −|−⟩1x
 1
√
2

|+⟩2x + |−⟩2x

et donc
|φ⟩=
1
√
2

|+⟩1 |−⟩2 + |−⟩1 |+⟩2

=
1
√
2

|+⟩1x |+⟩2x −|−⟩1x |−⟩2x

Il s’agit encore d’un état intriqué, donc quelque soit la base, |φ⟩reste intriqué.
23.3
Inégalités de Bell
Soient deux spin 1/2. On conisdère un système intriqué
|φ⟩=
1
√
2(|+, −⟩−|−, +⟩)
En A et en B, la mesure est possible par un Stern et Gerlarch dont on peut
choisir l’orientation. La distance entre A et B est suﬃsante pour supprimer tout
lien de causalité entre A et B. Soit τ l’écart temporel entre les mesures en A et
B. On a
τ ≪L
c
On rappelle que pour un état intriqué, il y a corrélation entre la mesure en
A et celle en B.
Cette situation donne lieu au paradoxe EPR (Einstein–Podolski–Rosen —
1935). Selon ses auteurs, la corrélation serait due à autre chose (variable cachée).
En 1964, un test quantitatif a été mis au point : les inégalités de Bell.
80

## Page 85

CHAPITRE 23. ÉTATS INTRIQUÉS
On considère quatre directions de mesures possibles : 2 pour A (#»a et #»a ′) et
2 pour B (#»b et #»b ′). On eﬀectue un grand nombre de mesures et on note A(a)
le résultat de la mesure selon #»a au point A, et de même pour A(a′), B(b), B(b′).
Pour chaque couple, on déﬁnit les corrélations E. Par exemple
E(a, b) = ⟨A(a)B(b)⟩= ℏ2
4 (P++(a, b) + P−−(a, b) −P+−(a, b) −P−+(a, b))
où P+−est la probabilité d’avoir ℏ/2 et −ℏ/2.
On déﬁnit la grandeur
S = A(a)B(b) + A(a)B(b′) + A(a′)B(b′) −A(a′)B(b)
On veut calculer la valeur moyenne
S = A(B + B′) + A′(B′ −B)
Les variables cachées sont B et B′. Les mesures donnent soit ±ℏ/2 et ±ℏ/2
(B + B′ = ±ℏet B −B′ = 0), soit ±ℏ/2 et ∓ℏ/2 (B + B′ = 0 et B −B′ = ±ℏ).
Et comme A, A′ = ±ℏ/2, alors
S = ±2ℏ2
4
ce qui donnent les inégalités de Bell
−2ℏ2
4 ≤⟨S⟩≤2ℏ2
4
(23.3)
En mécanique quantique, on a
⟨S⟩= E(a, b) + E(a, b′) + E(a′, b′) −E(a′, b)
que l’on calcule directement dans l’état |φ⟩. En calculant P++(a, b), etc., pour
|φ⟩, on montre que E(a, b) = −#»a · #»b . On a donc
E(a, b) = E(a, b′) = E(a′, b′) = −E(a′, b) = −1
√
2
ce qui donne
S = −4
√
2 = −2
√
2 ≤−2
Les inégalités de Bell sont violées : il n’y a pas de variables cachées.
81

## Page 86

CHAPITRE 23. ÉTATS INTRIQUÉS
82

## Page 87

Annexes
83

## Page 89

Exercices : Outils
mathématiques
Exercice .1. Matrices de Pauli
On déﬁnit les matrices
σx = σ1 =
0
1
1
0

σy = σ2 =
0
−i
i
0

σz = σ3 =
1
0
0
−1

I =
1
0
0
1

appelées matrices de Pauli. Elles jouent un rôle très important dans la descrip-
tion du comportement quantique du spin de l’électron et plus généralement de
tous les systèmes quantiquesà deux niveaux. On se propose de vériﬁer quelques-
unes de leurs propriétés souvent utilisées en mécanique quantique.
1. Vériﬁer que σ2
i = I.
2. Le commutateur [A, B] de deux matrices est [A, B] = AB −BA. Vériﬁer
que [σi, σi] = 0.
3. Vériﬁer que, pour i ̸= j, σiσj = iεijkσk 1.
4. Montrer que [σi, σj] = 2iεijkσk, si i ̸= j.
5. L’anticommuntateur {A, B} de deux matrices est {A, B} = AB + BA.
Vériﬁer que {σi, σi} = 2I.
6. On peut déﬁnir l’exponentielle d’une matrice A par son développement de
Taylor en puissance de A
exp(iλA) = 1 + iλA + (iλA)2
2!
+ · · ·
où λ est une constante arbitraire. Vériﬁer que
exp(iασx) = I cos α + iσx sin α
1. On a bien
σ2
i = I
1. εijk est le symbole de Levi–Civita et
ε =
 
0
1
−1
−1
0
1
1
−1
0
!
85

## Page 90

CHAPITRE 23. ÉTATS INTRIQUÉS
2. On a
[σi, σi] = 0
3. On a
σiσj = iεijkσk
4. On a
[σi, σj] = σiσj −σjσi
= iεijkσk −iεjikσk
= 2iεijkσk
5. On a
{σi, σi} = 2I
6.
{σi, σj} = σiσj + σjσi
= iεijkσk + iεjikσk
= 0
7. On a
exp(iασx) =
∞
X
k=0
(iασx)k
k!
=
∞
X
k=0
(−1)k α2k
(2k)! I +
∞
X
k=0
i(−1)k
α2k+1
(2k + 1)! σx
= I cos α + iσx sin α
Exercice .2. Matrices hermitiques, unitaires
Soit une matrice A = (aij), alors son hermitique est déﬁnie par
a†
ij = (at
ij)∗= a∗
ij
1. On a
σ†
i = σi
86

## Page 91

Index
État
propre, 10
Amplitude de probabilité, 19
Anticommutateur, 12
Bra, 10
Bracket, 10
Commutateur, 12
Constante
de Planck, 3
réduite, 4
Degré de liberté, 27
Eﬀet
tunnel, 47
Equation
de Schrödinger, 25
Espace
des états, 8, 9
Etat
intriqué, 28
stationnaire, 25
Facteur
gyromagnétique, 6
Fluctuation, 22
Fonction d’onde, 35
Grandeur
ﬂuctuation d’une (-), 22
Inégalités de Heisenberg, 22
Ket, 9
Magnéton de Bohr, 6
Matrice
élément de (-), 12
Moment cinétique
intrinsèque, voir Spin
Notation
de Dirac, 8, 9
Opérateur, 10
Adjoint, 12
auto-adjoint, voir Opérateur her-
mitien
hermitien, 12
identité, 16
prolongement, 28
spectre, 10
Produit tensoriel, 27
opérateur, 28
Relation
de commutation, 33
de fermeture, 16
Spin, 6
Superposition, 8
Valeur
moyenne, 20
Vecteur
d’état, 9
normé, 11
87

## Page 92

INDEX
88

## Page 93

Table des matières
I
Concepts fondamentaux
1
1
Introduction
3
1.1
Préambule . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
3
1.2
Expériences et eﬀets précurseurs
. . . . . . . . . . . . . . . . . .
3
1.3
Quantitication et constante de Planck
. . . . . . . . . . . . . . .
3
1.3.1
Analyse dimensionnelle
. . . . . . . . . . . . . . . . . . .
4
1.4
Aujourd’hui . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
4
2
L’expérience Stern et Gerlach
5
2.1
Description . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
5
2.2
Résultats
. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
6
2.3
Séquences d’appareil de Stern et Gerlach . . . . . . . . . . . . . .
7
2.3.1
Conﬁguration 1 . . . . . . . . . . . . . . . . . . . . . . . .
7
2.3.2
Conﬁguration 2 . . . . . . . . . . . . . . . . . . . . . . . .
7
2.3.3
Conﬁguration 3 . . . . . . . . . . . . . . . . . . . . . . . .
7
3
Kets, bras et opérateurs
9
3.1
Espaces des états . . . . . . . . . . . . . . . . . . . . . . . . . . .
9
3.2
Produit scalaire et bras
. . . . . . . . . . . . . . . . . . . . . . .
10
3.3
Opérateurs
. . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
11
3.3.1
Exemples d’opérateurs . . . . . . . . . . . . . . . . . . . .
13
4
Bases de l’espace des états et représentation matricielle
15
4.1
États propres d’un opérateur hermitien
. . . . . . . . . . . . . .
15
4.1.1
Représentation matricielle . . . . . . . . . . . . . . . . . .
17
5
Mesures et grandeurs physiques
19
5.1
Mesure en mécanique quantique . . . . . . . . . . . . . . . . . . .
19
5.1.1
Cas de valeurs propres dégénérées
. . . . . . . . . . . . .
20
5.2
Superposition . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
21
5.3
Grandeurs compatibles . . . . . . . . . . . . . . . . . . . . . . . .
21
5.3.1
Mesure de grandeurs compatibles . . . . . . . . . . . . . .
22
5.4
Inégalités de Heisenberg . . . . . . . . . . . . . . . . . . . . . . .
22
6
Évolution temporelle
25
7
Produit tensoriel d’espaces d’états
27
89

## Page 94

TABLE DES MATIÈRES
8
Retour sur le spin 1/2
29
II
Mécanique ondulatoire
31
9
Relations de commutation canonique
33
10 Fonction d’onde
35
11 Particule libre
37
12 Base des ondes planes
39
13 Particules dans une boite
41
14 Courant de probabilité
43
14.1 Forme locale de conservation
. . . . . . . . . . . . . . . . . . . .
43
15 Eﬀet tunnel
45
15.1 Particule dans un potentiel
. . . . . . . . . . . . . . . . . . . . .
45
15.2 Eﬀet tunnel à travers une barrière
. . . . . . . . . . . . . . . . .
46
16 Généraltion à trois dimensions
49
17 Oscillateurs harmoniques quantiques
51
17.1 Déﬁnitions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
51
17.2 Niveaux d’énergie . . . . . . . . . . . . . . . . . . . . . . . . . . .
52
17.2.1 Opérateurs de création et d’annihilation . . . . . . . . . .
52
17.2.2 Valeurs propres des opérateurs de création et d’annihilation 53
17.2.3 Détermination des niveaux d’énergie . . . . . . . . . . . .
53
17.2.4 Interprétations des opérateurs . . . . . . . . . . . . . . . .
54
17.3 États propres du hamiltonien . . . . . . . . . . . . . . . . . . . .
54
17.3.1 État fondamental . . . . . . . . . . . . . . . . . . . . . . .
54
17.3.2 Fonctions d’onde . . . . . . . . . . . . . . . . . . . . . . .
54
17.3.3 Action des opérateurs impulsion et position . . . . . . . .
56
17.3.4 Valeurs moyennes et ﬂuctuations . . . . . . . . . . . . . .
56
17.4 Théorème d’Ehrenfest . . . . . . . . . . . . . . . . . . . . . . . .
57
17.4.1 Énoncé
. . . . . . . . . . . . . . . . . . . . . . . . . . . .
57
17.4.2 Application à l’oscillateur harmonique . . . . . . . . . . .
58
17.5 Importance de l’oscillateur harmonique . . . . . . . . . . . . . . .
59
17.5.1 Électron dans un champ magnétique . . . . . . . . . . . .
59
17.5.2 Description quantique d’un cristal
. . . . . . . . . . . . .
59
17.5.3 Objets dans des potentiels harmoniques . . . . . . . . . .
59
17.5.4 Modèle de la dissipation d’énergie
. . . . . . . . . . . . .
60
18 Système à deux niveaux
61
18.1 Description . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
61
18.1.1 Problématique
. . . . . . . . . . . . . . . . . . . . . . . .
61
18.1.2 Déﬁnitions
. . . . . . . . . . . . . . . . . . . . . . . . . .
61
18.1.3 Sphère de Bloch
. . . . . . . . . . . . . . . . . . . . . . .
62
18.2 Hamiltonien d’un système à deux niveaux . . . . . . . . . . . . .
62
90

## Page 95

TABLE DES MATIÈRES
18.2.1 Forme générale . . . . . . . . . . . . . . . . . . . . . . . .
62
18.2.2 Niveaux d’énergie des états stationnaires . . . . . . . . . .
63
18.2.3 Anticroisement de niveaux . . . . . . . . . . . . . . . . . .
64
19 Spin 1/2 en champ magnétique
65
20 Évolution libre
67
21 Phénomène de résonance
69
22 Particules identiques en mécanique quantique
71
22.1 Indiscernabilité . . . . . . . . . . . . . . . . . . . . . . . . . . . .
71
22.1.1 Classique et quantique . . . . . . . . . . . . . . . . . . . .
71
22.1.2 Problème d’indétermination . . . . . . . . . . . . . . . . .
71
22.2 Échange et symétrie pour deux particules
. . . . . . . . . . . . .
72
22.2.1 Opérateur d’échange . . . . . . . . . . . . . . . . . . . . .
72
22.2.2 Symétrie des états à deux particuels . . . . . . . . . . . .
73
22.3 Principe de Pauli . . . . . . . . . . . . . . . . . . . . . . . . . . .
73
22.3.1 Fermions et bosons . . . . . . . . . . . . . . . . . . . . . .
73
22.3.2 Principe d’exclusion . . . . . . . . . . . . . . . . . . . . .
74
22.3.3 N particules identiques . . . . . . . . . . . . . . . . . . . .
74
22.3.4 Conséquences du principe de Pauli . . . . . . . . . . . . .
74
22.3.5 Interaction d’échange
. . . . . . . . . . . . . . . . . . . .
75
23 États intriqués
77
23.1 Système de deux spins 1/2 . . . . . . . . . . . . . . . . . . . . . .
77
23.1.1 Produit de deux opérateurs . . . . . . . . . . . . . . . . .
78
23.2 États intriqués
. . . . . . . . . . . . . . . . . . . . . . . . . . . .
78
23.3 Inégalités de Bell . . . . . . . . . . . . . . . . . . . . . . . . . . .
80
Outils mathématiques
85
Annexes
85
Index
87
Table des matières
89
91