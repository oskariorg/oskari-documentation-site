import Layout from '@/components/Layout'
import Text from '@/components/Text'
import { Metadata } from 'next'
import HighlightBox from '@/components/HighlightBox'
import Button from '@/components/Button'
export const metadata: Metadata = {
  title: 'Oskari Roadmap',
}


export default function OskariRoadmapPage() {
  return (
    <Layout heroSmall heroTitle='Oskari Roadmap' decorateLinks={true}>
      <div>
        <h2 id="roadmap">Oskari Roadmap 2027+</h2>
        <Text>
          Oskari roadmap for 2027 is a compiled by the many organisations that use Oskari and are members of the Oskari Joint Development Forum (JDF).
        </Text>
        <Text>
          Oskari coordinators and the Oskari JDF will continue to work on keeping Oskari as a product that is up-to-date and easy to use. 
        </Text>
        <Text>
          Oskari core development in 2027 consists of the following:
        </Text>
        
        <h3>Oskari 4.0 (Started Q4 2026)</h3>
        <Text>
            After the 3.4 release we will start working on Oskari 4.0. 
            Initial goals are updating server side libraries like:
        </Text>
        <Text>
          <ul style={{listStyleType: 'disc'}}>
            <li>Spring Framework version 6 to 7</li>
            <li>Jackson 2 to 3</li>
            <li>Tomcat 10.1 to 11</li>
            <li>...and related changes</li>
          </ul>
        </Text>
        <Text>
            For frontend functionality, as we are already bumping the major version, we are including a React-based implementation of the main navigation as a replacement for current divmanazer functionality.
            The goal is to make the main navigation API more streamlined and easier to understand for developers.
            For Oskari-based applications with customized functionality, this means that functionalities using the jQuery-based flyouts will probably need to be updated to React.
            We are still investigating the options if we can support having jQuery content inside a React-based flyout and what changes is required for bundles to be migrated to the new API.
            All bundles in the oskari-frontend repository will be migrated to use the new main navigation API.
        </Text>
        <Text>
            Other frontend changes that might be included are:
        </Text>
        <Text>
          <ul style={{listStyleType: 'disc'}}>
            <li>SVG-based (theme colored!) icons for toolbar and a new API for the toolbar functionality. This is a another big compatibility change that we would like to include on 4.0 with a new API if we can.</li>
            <li>Migrating plugin containers that are on top of the map and are still initialized with jQuery. These are on the roadmap for removing the jQuery parts from these, but its not certain we can include this on 4.0. The buttons on top of the map might see some API change.</li>
          </ul>
        </Text>
        <Text>
          Functionality for myplaces and userlayers will be dropped on 4.0 as the myfeatures functionality is the planned replacement for these and it is not feasible to maintain both myfeatures
           and the older similar functionalities side by side as we have plans on making myfeatures better than myplaces or userlayers are.
          We will be removing functionalities that have been replaced with others like:
        </Text>
        <Text>
          <ul style={{listStyleType: 'disc'}}>
            <li>Drop myplaces and userlayers (replaced with myfeatures)</li>
            <li>Drop 3D-functionalities (Works currently, but have not really been developed nor maintained and would require a new maintainer for the functionality)</li>
          </ul>
        </Text>
        
        <h3>Metadata search and display improvements (Starting Q1 2027)</h3>
        <Text>
            The functionality for searching and displaying metadata records (fetched from a CSW) will be under review and refactoring starting from Q3 2026.
        </Text>
        
        <h3>Library updates (ongoing Q1-Q4)</h3>
        <Text>     
            Updating the existing libraries makes sure that Oskari is up-to-date, safe to use and operates smoothly.
        </Text>

        <h3>Migrating the old jQuery components to React (ongoing Q1-Q4)</h3>
        <Text>
            Migrating to React will make Oskari easier to use for developers and simplifies maintaining the Oskari codebase.
            A big leap forward in React migration was made in the Oskari 3.0 update yet some components are still based on jQuery.
            Major milestones for this is included in 4.0, but probably still needs work after 4.0 as well.
        </Text>

        <h3>Improvements on the documentation (ongoing Q1-Q4)</h3>
        <Text>
            To make sure that Oskari is easy to implement and develop, the documentation has to be comprehensive and up-to-date.
            Improvements have been made after initial launch of the new site, but it could always be better and
            and there could always be more of it.
            Recognized issues are listed in GitHub repositories for:
        </Text>
        <Text>
          <ul style={{listStyleType: 'disc'}}>
            <li><a href='https://github.com/oskariorg/oskari-documentation-site/issues'>documentation site</a></li>
            <li><a href='https://github.com/oskariorg/oskari-documentation/issues'>documentation content (also includes issues for Oskari codebase)</a></li>
          </ul>
        </Text>

        <h2 id="process">The Oskari Roadmap process</h2>
        <Text>
        Oskari software is developed different parties: the National Land Survey of Finland, which is coordinating the Oskari project, organizations that use and develop Oskari and individual Oskari community members. 
        The development is based on jointly created vision described in the Roadmap and the individual needs of Oskari developing organizations.
        The source code provided by the community members or other developers will be integrated into the core Oskari software if deemed suitable. 
        The development projects should document the created source code with good codes of conduct, so that the reuse of the code is fluent.    
        The technical team of NLS FI checks the documentation before a commit can take place.
        
        </Text>

        <h2 id="release_schedule">Release schedule</h2>
        <Text>
        New Oskari versions are being released 2-4 times a year. Usually there is a new version every 3-4 months.
        </Text>
      </div>

      <HighlightBox
        style={{
          margin: '6rem 0',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '3rem',
            textAlign: 'center',
            alignItems: 'center',
          }}
        >
          <h3 style={{ fontSize: '1.625rem' }}>Give it a try!</h3>
          <p style={{ textAlign: 'center', fontSize: '1.125rem' }}>
            Try out the Oskari demo!
          </p>
          <Button
            variant='dark'
            title='Try Oskari demo'
            href='https://demo.oskari.org/'
            external
            newWindow
          />
        </div>
      </HighlightBox>
    </Layout>
  )
}
